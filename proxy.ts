// Next.js proxy hanya untuk melewati asset/static/API Auth.js.
// Proteksi halaman utama dilakukan di route group layout:
// - app/(protected)/layout.tsx → wajib login
// - app/(admin)/layout.tsx → wajib role admin

export function proxy() {
  // Tidak ada logic auth di sini agar tidak bentrok dengan layout protection.
  return
}

export const config = {
  matcher: [
    // Jalankan proxy hanya untuk page request, bukan API/static/image/file asset.
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}

