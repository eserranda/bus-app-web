"use client"

import { useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { useSession } from "next-auth/react"

const providerConfig = {
    google: {
        label: "Google",
        colors: ["#4285F4", "#EA4335", "#FBBC05", "#34A853"],
        icon: (
            <svg width="48" height="48" viewBox="0 0 18 18">
                <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908C16.657 13.952 17.64 11.645 17.64 9.2z" fill="#4285F4" />
                <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853" />
                <path d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.175 0 7.55 0 9s.348 2.825.957 4.039l3.007-2.332z" fill="#FBBC05" />
                <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
            </svg>
        ),
    },
    facebook: {
        label: "Facebook",
        colors: ["#1877F2", "#1877F2", "#1877F2", "#1877F2"],
        icon: (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="#1877F2">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
        ),
    },
} as const

type Provider = keyof typeof providerConfig

// Fallback jika provider tidak dikenali atau tidak ada provider (misal custom email login)
const fallbackConfig = {
    label: "Akun",
    colors: ["#6366f1", "#8b5cf6", "#a78bfa", "#c4b5fd"],
    icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
        </svg>
    ),
}

export default function CallbackPage() {
    const searchParams = useSearchParams()
    const provider = searchParams.get("provider") as Provider | null
    const redirectTo = searchParams.get("redirectTo") ?? "/"

    const config = (provider && providerConfig[provider]) ? providerConfig[provider] : fallbackConfig
    const { status } = useSession()

    useEffect(() => {
        if (status === "loading") return // Tunggu session selesai dicek

        const channel = new BroadcastChannel("auth_popup")

        if (status === "authenticated") {
            channel.postMessage({ type: "AUTH_SUCCESS", redirectTo })
        } else {
            // status === "unauthenticated" → login gagal / BE menolak
            channel.postMessage({ type: "AUTH_ERROR" })
        }

        // 📍 AMANKAN DI SINI: Beri jeda 50-100ms agar pesan sukses terkirim ke window utama
        const timeoutId = setTimeout(() => {
            channel.close()
            // window.close() 👈 Hapus ini, biarkan window utama yang mengeksekusi popup.close()
        }, 100)

        return () => {
            clearTimeout(timeoutId)
            channel.close()
        }
    }, [status, redirectTo])


    return (
        <div className="fixed inset-0 flex flex-col items-center justify-center bg-white">
            {config.icon}

            <div className="mt-6 flex gap-1.5">
                {config.colors.map((color, i) => (
                    <div
                        key={i}
                        className="h-2 w-2 rounded-full animate-bounce"
                        style={{
                            backgroundColor: color,
                            animationDelay: `${i * 0.15}s`,
                        }}
                    />
                ))}
            </div>

            <p className="mt-4 text-sm text-gray-500">
                Menyelesaikan login dengan {config.label}...
            </p>
        </div>
    )
}