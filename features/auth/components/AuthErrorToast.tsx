"use client"

import { useEffect } from "react"
import { toast } from "sonner"

export function AuthErrorToast({ error }: { error?: string }) {
    useEffect(() => {
        if (!error) return

        // cek dulu apakah ini popup window yang menerima pesan error dari proses login popup
        if (window.opener && window.opener !== window) {
            if (error === "AccessDenied") {
                // tutup popup dan kirim pesan error ke parent window

                const channel = new BroadcastChannel("auth_popup")
                channel.postMessage({
                    type: "AUTH_ERROR",
                    message: "Koneksi ke server gagal! Periksa backend Golang Anda."
                })
                channel.close()
            }
            return
        }

        let errorMessage = "Terjadi kesalahan saat masuk. Silakan coba lagi."

        // Petakan kode error internal NextAuth menjadi pesan ramah pengguna
        if (error === "AccessDenied") {
            errorMessage = "Koneksi ke server gagal!"
        } else if (error === "Verification") {
            errorMessage = "Token verifikasi sudah kedaluwarsa atau tidak valid."
        } else if (error === "Configuration") {
            errorMessage = "Ada masalah konfigurasi pada server autentikasi."
        }

        // Eksekusi toast
        toast.error(errorMessage, {
            id: "auth-error-trigger", // Mencegah duplikasi toast saat halaman re-render
            duration: 5000,
        })
    }, [error])

    return null // Komponen ini invisible, hanya numpang lewat untuk mengeksekusi fungsi side-effect
}