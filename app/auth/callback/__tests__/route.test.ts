import { NextRequest, NextResponse } from "next/server"
import { beforeEach, describe, expect, it, vi } from "vitest"
import { GET } from "../route"
import { proxy } from "@/proxy"

const { verifyOtp, exchangeCodeForSession, updateSession } = vi.hoisted(() => ({
    verifyOtp: vi.fn(),
    exchangeCodeForSession: vi.fn(),
    updateSession: vi.fn(),
}))

vi.mock("@/lib/supabase/server", () => ({
    createClient: async () => ({ auth: { verifyOtp, exchangeCodeForSession } }),
}))
vi.mock("@/lib/supabase/middleware", () => ({ updateSession }))

const origin = "https://waitlight.example"

beforeEach(() => {
    vi.resetAllMocks()
})

describe("auth callback", () => {
    it.each([
        ["email", "/dashboard"],
        ["recovery", "/reset-password"],
    ])("accepts a %s link without a PKCE cookie", async (type, destination) => {
        verifyOtp.mockResolvedValue({ data: { session: {} }, error: null })

        const response = await GET(new NextRequest(
            `${origin}/auth/callback?token_hash=email-link&type=${type}`,
        ))

        expect(verifyOtp).toHaveBeenCalledWith({ token_hash: "email-link", type })
        expect(exchangeCodeForSession).not.toHaveBeenCalled()
        expect(response.headers.get("location")).toBe(origin + destination)
    })

    it("routes an existing recovery link to the reset form after exchanging its code", async () => {
        exchangeCodeForSession.mockResolvedValue({
            data: { session: {} },
            error: null,
        })

        const response = await GET(new NextRequest(
            `${origin}/auth/callback?code=existing-link&next=/reset-password`,
        ))

        expect(response.headers.get("location")).toBe(origin + "/reset-password")
    })

    it("sends a regular OAuth session to the dashboard", async () => {
        exchangeCodeForSession.mockResolvedValue({
            data: { session: {} },
            error: null,
        })

        const response = await GET(new NextRequest(`${origin}/auth/callback?code=google-code`))

        expect(response.headers.get("location")).toBe(origin + "/dashboard")
    })

    it("returns an expired confirmation link to login", async () => {
        verifyOtp.mockResolvedValue({ data: { session: null }, error: { code: "otp_expired" } })

        const response = await GET(new NextRequest(
            `${origin}/auth/callback?token_hash=expired&type=email`,
        ))

        expect(response.headers.get("location")).toBe(origin + "/login?error=auth_callback_error")
    })
})

it("preserves the recovery session when opening the reset page", async () => {
    const supabaseResponse = NextResponse.next()
    supabaseResponse.cookies.set("session", "refreshed-session")
    updateSession.mockResolvedValue({ supabaseResponse, user: { id: "merchant" } })

    const response = await proxy(new NextRequest(origin + "/reset-password"))

    expect(response).toBe(supabaseResponse)
    expect(response.cookies.get("session")?.value).toBe("refreshed-session")
})
