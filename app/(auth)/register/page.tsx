import { redirect } from "next/navigation"
import Link from "next/link"
import { auth } from "@/features/auth"
import { GoogleSignInButton } from "@/features/auth/components/GoogleSignInButton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { AuthErrorToast } from "@/features/auth/components/AuthErrorToast"

export default async function RegisterPage({ searchParams, }: {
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
      <Card className="w-full  max-w-90 rounded-[24px] border-0 bg-white p-0 shadow-sm">
        <CardHeader className="items-center space-y-3 text-center pb-0 pt-8 px-7">
          {/* <div className="flex size-12 items-center justify-center rounded-[14px] bg-[#1a1a2e]">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
              <path d="M5 20 L13 6 L21 20" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M8.5 15 L17.5 15" stroke="white" strokeWidth="2.2" strokeLinecap="round"/>
            </svg>
          </div> */}
          <div className="space-y-1">
            <h1 className="text-xl font-medium text-gray-950">Buat Akun BusVelocity</h1>
            <p className="text-[13px] text-gray-400">Pesan tiket bus dengan mudah dan cepat</p>
          </div>
        </CardHeader>

        <CardContent className="space-y-3 px-7 pb-8 pt-6">

          {/* Info box */}
          <div className="flex gap-2.5 rounded-lg border border-gray-100 bg-gray-50 px-3.5 py-3">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0 text-blue-500">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
              <path d="M12 8v1M12 11v5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <p className="text-[12.5px] leading-relaxed text-gray-400">
              Akun kamu akan dibuat otomatis saat pertama kali masuk. Tidak perlu mengisi formulir pendaftaran.
            </p>
          </div>

          {/* Google — label "Daftar" bukan "Masuk" */}
          <GoogleSignInButton
            callbackUrl="/account"
            label="Daftar dengan Google"
          />

          {/* Divider */}
          <div className="flex items-center gap-2.5">
            <div className="h-px flex-1 bg-gray-100" />
            <span className="text-xs text-gray-300">atau</span>
            <div className="h-px flex-1 bg-gray-100" />
          </div>

          {/* Apple — coming soon */}
          <button
            disabled
            className="flex w-full cursor-not-allowed items-center justify-center gap-2.5 rounded-lg border border-gray-100 px-4 py-2.5 opacity-50"
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" className="text-gray-700">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
            </svg>
            <span className="text-sm font-medium text-gray-400">Daftar dengan Apple</span>
            <span className="rounded-full border border-gray-200 bg-gray-50 px-2 py-0.5 text-[11px] text-gray-400">
              Segera
            </span>
          </button>

          <p className="pt-1 text-center text-xs text-gray-300">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-blue-400 hover:underline">
              Masuk di sini
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  )
}