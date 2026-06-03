"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function LoginError({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f6f9] px-4 py-12">
      <Card className="w-full max-w-md rounded-[28px] border-0 bg-white p-2 text-center shadow-sm">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-950">Login gagal</CardTitle>
          <CardDescription className="text-gray-500">
            Terjadi gangguan saat memulai proses login. Coba ulangi atau kembali ke beranda.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex gap-3">
          <Button onClick={reset} className="flex-1 rounded-2xl bg-brand text-white hover:bg-brand-hover">
            Coba lagi
          </Button>
          <Button asChild variant="outline" className="flex-1 rounded-2xl">
            <Link href="/">Beranda</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  )
}

