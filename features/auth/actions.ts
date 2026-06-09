// features/auth/actions.ts
"use server"

import { signOut } from "@/features/auth"
import { getToken } from "next-auth/jwt"
import { cookies, headers } from "next/headers"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL

export async function handleLogout() {
    try {
        console.log("[Logout Action] Starting logout process...")

        const req = {
            headers: Object.fromEntries((await headers()).entries()),
            cookies: Object.fromEntries(
                (await cookies()).getAll().map((c) => [c.name, c.value])
            ),
        } as any

        // ambil token dari JWT (bukan session) karena session tidak expose refresh_token
        const token = await getToken({
            req,
            secret: process.env.AUTH_SECRET,
        })

        const refresh_token = token?.refresh_token

        console.log("[Logout Action] access_token:", token?.access_token ? "Found" : "Not found")
        console.log("[Logout Action] refresh_token:", refresh_token ? "Found" : "Not found")

        if (!refresh_token || typeof refresh_token !== "string") {
            console.log("[Logout Action] No refresh_token in JWT, skip BE call")
            await signOut({ redirectTo: "/login" })
            return
        }

        console.log("[Logout Action] Revoking refresh_token at BE...")

        const response = await fetch(`${API_BASE_URL}/api/session/logout`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refresh_token }),
        })

        if (!response.ok) {
            const errorText = await response.text().catch(() => "")
            console.error("[Logout Action] BE returned error:", response.status, errorText)
        } else {
            console.log("[Logout Action] Refresh token revoked successfully")
        }
    } catch (error) {
        console.error("[Logout Action] Error:", error)
    } finally {
        await signOut({ redirectTo: "/login" })
    }
}





// export async function handleLogout() {
//     try {
//         console.log("[Logout Action] Starting logout process...")

//         // ─── 1. AMBIL REFRESH_TOKEN DARI JWT TOKEN (BUKAN SESSION) ───
//         // Session tidak expose refresh_token (security), jadi baca langsung dari JWT
//         const cookieStore = await cookies()
//         const sessionCookie = cookieStore.get("authjs.session-token") ||
//             cookieStore.get("__Secure-authjs.session-token")

//         if (!sessionCookie) {
//             console.log("[Logout Action] No session cookie found, skip BE call")
//             await signOut({ redirectTo: "/login" })
//             return
//         }

//         // Decode JWT token pakai next-auth/jwt helper
//         const token = await getToken({
//             req: {
//                 headers: {
//                     cookie: `${sessionCookie.name}=${sessionCookie.value}`,
//                 },
//             } as any,
//             secret: process.env.AUTH_SECRET,
//         })

//         const refresh_token = token?.refresh_token

//         console.log("[Logout Action] access_token:", token?.access_token ? "Found" : "Not found")
//         console.log("[Logout Action] refresh_token:", refresh_token ? "Found" : "Not found")

//         if (!refresh_token || typeof refresh_token !== "string") {
//             console.log("[Logout Action] No refresh_token in JWT, skip BE call")
//             await signOut({ redirectTo: "/login" })
//             return
//         }

//         // ─── 2. PANGGIL BE UNTUK REVOKE REFRESH_TOKEN ───
//         console.log("[Logout Action] Revoking refresh_token at BE...")

//         const response = await fetch(`${API_BASE_URL}/api/session/logout`, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({ refresh_token }),
//         })

//         if (!response.ok) {
//             const errorText = await response.text().catch(() => "")
//             console.error("[Logout Action] BE returned error:", response.status, errorText)
//             // Tetap lanjut signOut agar user tidak stuck
//         } else {
//             console.log("[Logout Action] Refresh token revoked successfully")
//         }

//     } catch (error) {
//         console.error("[Logout Action] Error:", error)
//     } finally {
//         // ─── 3. LOGOUT AUTH.JS (HAPUS COOKIE SESSION) ───
//         // Dimasukkan ke finally agar tetap logout walau BE error
//         await signOut({ redirectTo: "/login" })
//     }
// }
