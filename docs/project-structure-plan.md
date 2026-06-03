# Rencana Struktur Project

Project ini menggunakan pendekatan Next.js App Router dengan pemisahan route, feature domain, dan shared UI.

## Design Tokens & Brand Color

Warna brand didefinisikan terpusat di `app/globals.css` sebagai Tailwind v4 `@theme` token. **Jangan hardcode warna di komponen** — gunakan token di bawah:

| Token             | Kode Warna | Kegunaan                       |
|-------------------|------------|--------------------------------|
| `bg-brand`        | `#ea3e45`  | Background utama (button, CTA) |
| `text-brand`      | `#ea3e45`  | Teks aksen / active state      |
| `bg-brand-hover`  | `#d6353c`  | Hover state (desktop only)     |
| `bg-brand-50`     | `#fef2f2`  | Background soft (alert, badge) |
| `bg-brand-100`    | `#fee2e2`  | Background medium              |
| `bg-brand-200`    | `#fecaca`  | Active/selected background     |
| `border-brand-100`| `#fee2e2`  | Border aksen                   |

Untuk mengganti warna brand, cukup ubah nilai `--color-brand` dan `--color-brand-hover` di `app/globals.css`. Seluruh aplikasi akan ikut berubah.

## Context7 — Selalu Gunakan Package Terbaru

Gunakan **Context7** sebagai sumber dokumentasi utama sebelum menambah atau meng-upgrade package. Jangan mengandalkan memori model untuk versi API.

- Sebelum install package baru → cek versi terbaru dan breaking changes via Context7
- Sebelum menggunakan API dari package yang sudah ada → verifikasi signature dan deprecation
- Contoh: `date-fns.format()`, `react-day-picker.onSelect`, `vaul.snapPoints`

## Route Groups

### Public

Digunakan untuk halaman yang bisa diakses tanpa login.

- app/(public)/page.tsx -> Landing page
- app/(public)/search/page.tsx -> Hasil pencarian bus
- app/(public)/detail/[id]/page.tsx -> Detail bus/tiket
- app/(public)/help/page.tsx -> Bantuan publik

### Dashboard

Digunakan untuk area pengguna setelah login.

- app/(dashboard)/account/page.tsx -> Ringkasan dashboard
- app/(dashboard)/tickets/page.tsx -> Tiket yang dibeli
- app/(dashboard)/history/page.tsx -> Riwayat perjalanan
- app/(dashboard)/rewards/page.tsx -> Poin/reward
- app/(dashboard)/account/page.tsx -> Informasi akun

## Feature Modules

Folder features/ berisi domain aplikasi. Komponen di dalamnya sebaiknya spesifik ke fitur, bukan global.

### Search

- features/search/components/ -> UI khusus pencarian
- features/search/hooks/ -> state dan behavior form pencarian
- features/search/types/ -> type domain search
- features/search/data/ -> mock/static data sementara
- features/search/repositories/ -> akses data source, mock sekarang API nanti
- features/search/services/ -> business logic dan orchestration
- features/search/mappers/ -> transform data jika nanti ada DTO API

### Tickets, User, Rewards

Mengikuti pola yang sama agar mudah dikembangkan ketika dashboard mulai dibuat.

## Shared Layers

- components/ui/ -> primitive UI dari shadcn/radix, tidak boleh berisi business logic
- components/shared/ -> komponen reusable lintas fitur seperti nav, header, empty state
- lib/ -> utility dan infrastruktur umum
- lib/api/ -> API client/fetcher saat BE siap
- lib/config/ -> konfigurasi runtime
- lib/constants/ -> constant global lintas fitur

## Local Repository Pattern

Selama backend belum siap, repository mengembalikan data lokal/mock. Ketika API siap, isi repository diganti menjadi request ke endpoint backend tanpa mengubah UI secara besar.

Alur yang disarankan:

UI -> Service -> Repository -> Mock/API

Contoh:

SearchForm -> searchService.searchBuses() -> searchRepository.searchBuses() -> mock data sekarang, API nanti.

## Prinsip Migrasi

1. Mobile flow saat ini tetap menjadi acuan utama.
2. Logic search dipindahkan bertahap dari app/(public)/components ke features/search.
3. Desktop menggunakan logic yang sama dengan mobile agar flow konsisten.
4. Dashboard dibuat sebagai shell terlebih dahulu sebelum business logic final.
5. Jangan menghapus struktur lama sebelum import dan route baru dipastikan berjalan.

