import type { Metadata } from "next"
import { ResetPasswordForm } from "@/components/sections/ResetPasswordForm"
import { resetPasswordAction } from "@/lib/actions/auth"
import { requireAuth } from "@/lib/supabase/require-auth"

export const metadata: Metadata = {
    title: "Nouveau mot de passe — WaitLight",
    description:
        "Choisissez un nouveau mot de passe pour votre compte WaitLight.",
}

/** Render the form after the callback has established a session. */
export default async function ResetPasswordPage() {
    await requireAuth()

    return (
        <>
            <div className="mb-6 text-center">
                <h1 className="text-2xl font-bold text-text-primary">
                    Nouveau mot de passe
                </h1>
                <p className="mt-1 text-sm text-text-secondary">
                    Choisissez un mot de passe sécurisé pour votre compte.
                </p>
            </div>

            <ResetPasswordForm action={resetPasswordAction} />
        </>
    )
}
