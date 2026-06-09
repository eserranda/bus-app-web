"use client"

import { signIn } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { PopupCloseHandler } from "../utils/popup-close-handler"
import { toast } from "sonner"

type Props = {
  callbackUrl: string
  label?: string
}

const isSafeCallback = (url: string): boolean => {
  try {
    return new URL(url, window.location.origin).origin === window.location.origin
  } catch {
    return false
  }
}

export function GoogleSignInButton({
  callbackUrl,
  label = "Masuk dengan Google",
}: Props) {
  const [isLoading, setIsLoading] = useState(false)

  const handleGoogleLogin = async () => {
    setIsLoading(true)

    const safeCallbackUrl = isSafeCallback(callbackUrl) ? callbackUrl : "/"
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)

    if (isMobile) {
      try {
        await signIn("google", { callbackUrl: safeCallbackUrl })
      } catch {
        setIsLoading(false)
      }
      return
    }

    // Desktop: popup flow
    const popupCallbackUrl = `/callback?provider=google&redirectTo=${encodeURIComponent(safeCallbackUrl)}`

    const signInResult = await signIn("google", {
      redirect: false,
      callbackUrl: popupCallbackUrl,
    })

    if (!signInResult?.url) {
      setIsLoading(false)
      return
    }

    const width = 500
    const height = 600
    const left = window.screen.width / 2 - width / 2
    const top = window.screen.height / 2 - height / 2

    const popup = window.open(
      signInResult.url,
      "Google Login",
      `width=${width},height=${height},top=${top},left=${left},scrollbars=yes,resizable=yes`
    )

    if (!popup) {
      // Fallback jika popup diblokir browser
      await signIn("google", { callbackUrl: safeCallbackUrl })
      return
    }

    const handler = new PopupCloseHandler({
      popup,
      callbackUrl: safeCallbackUrl,
      onSuccess: () => {
        window.location.href = safeCallbackUrl
      },
      onCancel: () => {
        setIsLoading(false)
        // Tampilkan notifikasi pembatalan login
        toast.error("Login Dibatalkan")
      },
      onError: (errorMessage) => {
        setIsLoading(false)
        toast.error("Gagal Masuk", {
          description: errorMessage,
          duration: 5000,
        })
      },
    })

    handler.start()
  }

  return (
    <Button
      type="button"
      size="lg"
      disabled={isLoading}
      onClick={handleGoogleLogin}
      className="h-11 w-full rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-800 shadow-none hover:bg-gray-50"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" className="shrink-0 mr-2">
        <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908C16.657 13.952 17.64 11.645 17.64 9.2z" fill="#4285F4" />
        <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.258c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853" />
        <path d="M3.964 10.707c-.18-.54-.282-1.117-.282-1.707s.102-1.167.282-1.707V4.961H.957C.347 6.175 0 7.55 0 9s.348 2.825.957 4.039l3.007-2.332z" fill="#FBBC05" />
        <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z" fill="#EA4335" />
      </svg>
      {isLoading ? "Menghubungkan..." : label}
    </Button>
  )
}