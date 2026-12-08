/**
 * @module auth-callback
 * @category Routes
 *
 * ### `GET /auth/callback`
 *
 * OAuth/PKCE callback Route Handler. Supabase redirects here after:
 * - Email confirmation (sign-up)
 * - Password reset (magic link)
 * - OAuth provider authentication (Google, Apple)
 *
 * OAuth and older e-mail links use a PKCE code. E-mail templates can send a
 * token hash directly so the link also works on another device.
 *
 * | Scenario | Query params | Redirect |
 * |---|---|---|
 * | OAuth cancelled | `?error=access_denied` | `/login?error=oauth_cancelled` |
 * | OAuth error | `?error=*` | `/login?error=oauth_error` |
 * | Successful confirmation or sign-in | `?code=*` or `?token_hash=*&type=email` | `/dashboard` |
 * | Successful recovery | Recovery PKCE code or `?token_hash=*&type=recovery` | `/reset-password` |
 * | Invalid/expired code | `?code=*` (exchange fails) | `/login?error=auth_callback_error` |
 * | No code | — | `/login?error=auth_callback_error` |
 *
 * > This route is **excluded from middleware protection** by design.
 */
import { NextResponse, type NextRequest } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { checkRateLimit } from "@/lib/utils/rate-limit"

export async function GET(request: NextRequest) {
    const { searchParams, origin } = new URL(request.url)
    const code = searchParams.get("code")
    const tokenHash = searchParams.get("token_hash")
    const type = searchParams.get("type")

    // ── Rate Limiting ────────────────────────────────────────────────────────
    const ip = request.headers.get("x-forwarded-for") ?? "unknown"
    const isAllowed = checkRateLimit(`auth_callback_${ip}`, 10, 60_000) // 10 hits per minute per IP

    if (!isAllowed) {
        return NextResponse.redirect(`${origin}/login?error=oauth_error&message=Too+many+requests`)
    }

    // ── OAuth provider returned an error (e.g. user cancelled) ────────────
    const oauthError = searchParams.get("error")
    if (oauthError) {
        const errorCode =
            oauthError === "access_denied" ? "oauth_cancelled" : "oauth_error"
        return NextResponse.redirect(`${origin}/login?error=${errorCode}`)
    }

    if (tokenHash && (type === "email" || type === "recovery")) {
        const supabase = await createClient()
        const { data, error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type,
        })

        if (!error && data.session) {
            const destination = type === "recovery" ? "/reset-password" : "/dashboard"
            return NextResponse.redirect(new URL(destination, origin), {
                headers: { "Referrer-Policy": "no-referrer" },
            })
        }
    } else if (code) {
        const supabase = await createClient()
        const { data, error } = await supabase.auth.exchangeCodeForSession(code)

        if (!error && data.session) {
            const destination = searchParams.get("next") === "/reset-password"
                ? "/reset-password"
                : "/dashboard"
            return NextResponse.redirect(new URL(destination, origin))
        }
    }

    return NextResponse.redirect(new URL("/login?error=auth_callback_error", origin), {
        headers: { "Referrer-Policy": "no-referrer" },
    })
}
