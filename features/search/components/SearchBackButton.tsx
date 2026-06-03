"use client"

import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"

// Tombol back icon-only agar header pencarian ringkas seperti aplikasi tiket pada mobile.
// Aksinya tetap memakai history browser agar kembali ke halaman sebelumnya.
export function SearchBackButton() {
  const router = useRouter()

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-gray-700 hover:bg-gray-100 active:scale-95"
      aria-label="Kembali ke halaman sebelumnya"
    >
      <ArrowLeft className="h-5 w-5" />
    </button>
  )
}

