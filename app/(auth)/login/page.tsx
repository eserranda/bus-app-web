import { redirect } from "next/navigation"
import { auth } from "@/features/auth"
import { GoogleSignInButton } from "@/features/auth/components/GoogleSignInButton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { AppleSignInButton } from "@/features/auth/components/AppleSignInButton"
import Link from "next/link"
import { AuthErrorToast } from "@/features/auth/components/AuthErrorToast"

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>
}) {
  const session = await auth()
  const { callbackUrl, error } = await searchParams

  if (session?.user) {
    redirect(callbackUrl ?? "/account")
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f4f1] px-4 py-12">
      <AuthErrorToast error={error} />
      <Card className="w-full max-w-90 rounded-[24px] border-0 bg-white p-0 shadow-sm">
        <CardHeader className="items-center space-y-3 text-center pb-0 pt-8 px-7">

          {/* Logo */}
          {/* <div className="flex size-12 items-center justify-center rounded-[14px] bg-[#1a1a2e]">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <path d="M5 20 L13 6 L21 20" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8.5 15 L17.5 15" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            </svg>
          </div> */}

          <div className="space-y-1">
            <h1 className="text-xl font-medium text-gray-950">Masuk ke BusVelocity</h1>
            <p className="text-[13px] text-gray-400">Pilih metode masuk untuk melanjutkan</p>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 px-7 pb-8 pt-6">

          {/* Google */}
          <GoogleSignInButton callbackUrl={callbackUrl ?? "/account"} />

          {/* Divider */}
          <div className="flex items-center gap-2.5">
            <div className="h-px flex-1 bg-gray-100" />
            <span className="text-xs text-gray-300">atau</span>
            <div className="h-px flex-1 bg-gray-100" />
          </div>

          {/* Apple — coming soon */}
          <AppleSignInButton callbackUrl={callbackUrl ?? "/account"} />

          <p className="pt-1 text-center text-xs text-gray-300">
            Belum punya akun?{" "}
            <Link href="/register" className="text-blue-400 hover:underline">
              Daftar di sini
            </Link>
          </p>
        </CardContent>
      </Card>

    </main>
  )
}