import { afterEach, describe, expect, it, vi } from "vitest"
import { forgotPasswordAction, registerAction, resetPasswordAction } from "../auth"

const { resetPasswordForEmail, signUp, updateUser, signOut, redirect } = vi.hoisted(() => ({
    resetPasswordForEmail: vi.fn(),
    signUp: vi.fn(),
    updateUser: vi.fn(),
    signOut: vi.fn(),
    redirect: vi.fn((path: string) => { throw new Error(path) }),
}))

vi.mock("next/headers", () => ({
    headers: async () => new Headers({ host: "waitlight.example" }),
}))
vi.mock("next/navigation", () => ({ redirect }))
vi.mock("@/lib/supabase/server", () => ({
    createClient: async () => ({ auth: { resetPasswordForEmail, signUp, updateUser, signOut } }),
}))

function accountForm() {
    const form = new FormData()
    form.set("email", "merchant@example.com")
    form.set("password", "StrongPassword#1")
    form.set("confirm_password", "StrongPassword#1")
    return form
}

afterEach(() => {
    vi.clearAllMocks()
    vi.restoreAllMocks()
})

describe("merchant auth actions", () => {
    it("logs delivery failures and gives recovery requests the same response", async () => {
        const log = vi.spyOn(console, "error").mockImplementation(() => {})
        resetPasswordForEmail
            .mockResolvedValueOnce({ error: { status: 500, code: "unexpected_failure" } })
            .mockResolvedValueOnce({ error: null })

        await expect(forgotPasswordAction(accountForm())).resolves.toEqual({ data: null })
        await expect(forgotPasswordAction(accountForm())).resolves.toEqual({ data: null })
        expect(log).toHaveBeenCalledWith(
            "[auth]", "password recovery", { status: 500, code: "unexpected_failure" },
        )
    })

    it("shows a temporary outage when signup fails at the provider", async () => {
        vi.spyOn(console, "error").mockImplementation(() => {})
        signUp.mockResolvedValue({ data: {}, error: { status: 526 } })

        await expect(registerAction(accountForm())).resolves.toMatchObject({
            error: expect.stringContaining("temporairement indisponible"),
        })
    })

    it("ends the recovery session after successfully changing the password", async () => {
        updateUser.mockResolvedValue({ error: null })
        signOut.mockResolvedValue({ error: null })

        await expect(resetPasswordAction(accountForm())).rejects.toThrow("/login?reset=success")
        expect(signOut).toHaveBeenCalledWith({ scope: "local" })
    })
})
