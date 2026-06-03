import type { ReactNode } from "react"
import Link from "next/link"
import { redirect } from "next/navigation"

import BottomNav from "@/components/shared/layout/BottomNav"
import { auth } from "@/features/auth"
import { SignOutButton } from "@/features/auth/components/SignOutButton"

const protectedNavItems = [
  { href: "/account", label: "Akun" },
  { href: "/tickets", label: "Tiket Saya" },
  { href: "/history", label: "Riwayat" },
  { href: "/rewards", label: "Reward" },
]

export default async function ProtectedLayout({ children }: { children: ReactNode }) {
  const session = await auth()

  if (!session?.user) {
    redirect("/login?callbackUrl=/account")
  }

  return (
    <main className="min-h-screen bg-[#f4f6f9] font-sans">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 md:flex-row md:gap-6">
        <aside className="mb-4 rounded-[20px] bg-white p-4 shadow-sm md:mb-0 md:w-64 md:self-start">
          <h1 className="mb-1 text-xl font-bold text-gray-900">Dashboard</h1>
          <p className="mb-4 text-sm text-gray-500">{session.user.email}</p>
          <nav className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
            {protectedNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-2xl px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-brand-50 hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 hidden md:block">
            <SignOutButton />
          </div>
        </aside>
        <section className="flex-1 rounded-[24px] bg-white p-5 shadow-sm md:p-8">{children}</section>
      </div>
      <BottomNav />
    </main>
  )
}


