-- Keep the existing RPC for deployed callers and account exports.
create or replace function public.get_analytics_wait_before_call(
    p_merchant_id uuid,
    p_period text default 'all'
)
returns table (
    day_of_week integer,
    hour integer,
    ticket_count integer,
    avg_wait_minutes numeric,
    total_wait_seconds numeric,
    wait_sample_count integer
)
language sql
stable
security invoker
set search_path = ''
as $$
    with bounds as (
        select case p_period
            when 'seven_days' then (now() at time zone 'Europe/Paris') - interval '7 days'
            when 'month' then date_trunc('month', now() at time zone 'Europe/Paris')
            when 'three_months' then (now() at time zone 'Europe/Paris') - interval '3 months'
        end at time zone 'Europe/Paris' as start_at
    ), completed as (
        select q.joined_at at time zone 'Europe/Paris' as local_joined_at,
               case when q.called_at >= q.joined_at
                    then extract(epoch from (q.called_at - q.joined_at))
               end as wait_seconds
        from public.queue_items q cross join bounds b
        where q.merchant_id = p_merchant_id
          and q.merchant_id = (select auth.uid())
          and q.status = 'done'
          and p_period in ('seven_days', 'month', 'three_months', 'all')
          and (b.start_at is null or q.joined_at >= b.start_at)
          and (p_period = 'all' or q.joined_at < now())
    )
    select extract(dow from local_joined_at)::integer,
           extract(hour from local_joined_at)::integer,
           count(*)::integer,
           round(avg(wait_seconds) / 60, 1),
           coalesce(sum(wait_seconds), 0),
           count(wait_seconds)::integer
    from completed
    group by 1, 2
    order by 1, 2;
$$;

revoke execute on function public.get_analytics_wait_before_call(uuid, text) from public, anon;
grant execute on function public.get_analytics_wait_before_call(uuid, text) to authenticated;
