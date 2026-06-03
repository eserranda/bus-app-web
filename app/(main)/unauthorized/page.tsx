import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f6f9] px-4 py-12">
      <Card className="w-full max-w-lg rounded-[28px] border-0 bg-white p-2 text-center shadow-sm">
        <CardHeader>
          <p className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-lg font-bold text-brand">
            403
          </p>
          <CardTitle className="text-2xl font-bold text-gray-950">Akses tidak diizinkan</CardTitle>
          <CardDescription className="text-gray-500">
            Akun Anda tidak memiliki role yang diperlukan untuk membuka halaman ini.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Button asChild className="flex-1 rounded-2xl bg-brand text-white hover:bg-brand-hover">
            <Link href="/account">Ke Dashboard</Link>
          </Button>
          <Button asChild variant="outline" className="flex-1 rounded-2xl">
            <Link href="/">Beranda</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}

