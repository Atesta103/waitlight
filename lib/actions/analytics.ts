"use server"

import { createClient } from "@/lib/supabase/server"
import type { Database } from "@/types/database"

type AnalyticsRpcRow = Database["public"]["Functions"]["get_analytics_wait_before_call"]["Returns"][number]

export type AnalyticsRow = Omit<AnalyticsRpcRow, "avg_wait_minutes"> & {
    avg_wait_minutes: number | null
}

export type AnalyticsPeriod = "seven_days" | "month" | "three_months" | "all"

export async function getAnalyticsAction(
    period: AnalyticsPeriod = "all",
): Promise<{ data: AnalyticsRow[] } | { error: string }> {
    if (period !== "seven_days" && period !== "month" && period !== "three_months" && period !== "all") {
        return { error: "Cette période n’est pas disponible." }
    }

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return { error: "Session expirée. Veuillez vous reconnecter." }
    }

    const { data, error } = await supabase.rpc("get_analytics_wait_before_call", {
        p_merchant_id: user.id,
        p_period: period,
    })

    if (error) {
        return { error: "Impossible de charger les statistiques." }
    }

    return { data: data ?? [] }
}
