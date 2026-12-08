-- Complete any profiles left without settings by the previous two-step flow.
insert into public.settings (merchant_id)
select id from public.merchants
on conflict (merchant_id) do nothing;

create function public.complete_merchant_onboarding(
    p_name text,
    p_business_type text,
    p_slug text,
    p_max_capacity integer,
    p_welcome_message text,
    p_qr_mode text
)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
declare
    merchant_user_id uuid := auth.uid();
begin
    if merchant_user_id is null then
        raise insufficient_privilege using message = 'Authentication required';
    end if;

    insert into public.merchants (id, name, business_type, slug, is_open)
    select merchant_user_id, p_name, p_business_type, p_slug, false
    where not exists (select 1 from public.merchants where id = merchant_user_id)
    on conflict (id) do nothing;

    insert into public.settings (merchant_id, max_capacity, welcome_message, qr_mode)
    values (merchant_user_id, p_max_capacity, p_welcome_message, p_qr_mode)
    on conflict (merchant_id) do nothing;
end;
$$;

revoke execute on function public.complete_merchant_onboarding(text, text, text, integer, text, text)
    from public, anon;
grant execute on function public.complete_merchant_onboarding(text, text, text, integer, text, text)
    to authenticated;
