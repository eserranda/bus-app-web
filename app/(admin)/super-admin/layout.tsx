import { ReactNode } from "react"
import Link from "next/link"
import { redirect } from "next/navigation"

import { auth } from "@/features/auth"
import { SignOutButton } from "@/features/auth/components/SignOutButton"

export default async function SuperAdminLayout({ children }: { children: ReactNode }) {
  const session = await auth()

  if (!session?.user) {
    redirect("/login?callbackUrl=/super-admin")
  }

  if (session.user.role !== "super_admin") {
    redirect("/unauthorized")
  }

  return (
    <main className="min-h-screen bg-[#f4f6f9] px-4 py-6 font-sans">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-[260px_1fr]">
        <aside className="rounded-[24px] bg-white p-5 shadow-sm">
          <h1 className="text-xl font-bold text-gray-950">Super Admin</h1>
          <p className="mt-1 text-sm text-gray-500">{session.user.email}</p>
          <nav className="mt-6 flex flex-col gap-2">
            <Link href="/super-admin" className="rounded-2xl px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-brand-50 hover:text-brand">Overview</Link>
            <Link href="/super-admin/users" className="rounded-2xl px-4 py-3 text-sm font-semibold text-gray-600 transition hover:bg-brand-50 hover:text-brand">Users</Link>
          </nav>
          <div className="mt-6">
            <SignOutButton />
          </div>
        </aside>
        <section className="rounded-[24px] bg-white p-5 shadow-sm md:p-8">{children}</section>
      </div>
    </main>
  )
}


