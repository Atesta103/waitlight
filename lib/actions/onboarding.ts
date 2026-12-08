/**
 * @module actions/onboarding
 * @category Actions
 *
 * Server Actions for the merchant onboarding flow (first-time setup).
 */
"use server"

import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { OnboardingSchema } from "@/lib/validators/onboarding"

/**
 * Check whether a slug is already taken (no merchant exclusion).
 *
 * Used during onboarding before a merchant row exists. For the settings
 * context (where the merchant's own slug must be excluded), use
 * `checkSlugAvailabilitySettingsAction` instead.
 *
 * Called client-side from `SlugInput` with a **500ms debounce**.
 *
 * @param slug - Slug string to check.
 * @returns `true` if available, `false` if taken.
 */
export async function checkSlugAvailabilityAction(
    slug: string,
): Promise<boolean> {
    const supabase = await createClient()
    const { data } = await supabase
        .from("merchants")
        .select("id")
        .eq("slug", slug)
        .maybeSingle()

    return data === null
}

/**
 * Create the `merchants` and `settings` rows for the authenticated user.
 * Final step of the onboarding wizard.
 *
 * The database creates both rows in one transaction. Repeated submissions
 * preserve any existing merchant and settings.
 *
 * @param formData - Mapped to {@link OnboardingSchema} before validation.
 * @returns Redirects to `/dashboard` on success or returns a validation or setup error.
 */
export async function createMerchantAction(formData: {
    name: string
    businessType: string
    slug: string
    maxCapacity: number
    welcomeMessage: string
    qrMode?: "kiosk" | "assisted"
}): Promise<{ error: string } | never> {
    const parsed = OnboardingSchema.safeParse({
        name: formData.name,
        business_type: formData.businessType,
        slug: formData.slug,
        max_capacity: formData.maxCapacity,
        welcome_message: formData.welcomeMessage || undefined,
        qr_mode: formData.qrMode,
    })

    if (!parsed.success) {
        return {
            error: parsed.error.issues[0]?.message ?? "Données invalides.",
        }
    }

    const supabase = await createClient()

    // getUser() forces a round-trip to validate the session token,
    // which is more secure than getSession() which just reads the cookie.
    const {
        data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
        return {
            error: "Session expirée. Veuillez vous reconnecter.",
        }
    }

    const { error } = await supabase.rpc("complete_merchant_onboarding", {
        p_name: parsed.data.name,
        p_business_type: parsed.data.business_type,
        p_slug: parsed.data.slug,
        p_max_capacity: parsed.data.max_capacity,
        p_welcome_message: parsed.data.welcome_message ?? null,
        p_qr_mode: parsed.data.qr_mode,
    })

    if (error?.code === "23505") {
        return { error: "Ce slug est déjà utilisé. Choisissez-en un autre." }
    }
    if (error) {
        console.error("[createMerchantAction] onboarding failed:", error.code)
        return { error: "Erreur lors de la configuration. Veuillez réessayer." }
    }

    redirect("/dashboard")
}
