"use client"

import { Home, Ticket, HelpCircle, User } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"

const navItems = [
  { href: "/home", icon: Home, label: "Home" },
  { href: "/tickets", icon: Ticket, label: "Tiket Saya" },
  { href: "/help", icon: HelpCircle, label: "Bantuan" },
  { href: "/account", icon: User, label: "Akun" },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-8 py-3  flex justify-between items-center z-50 rounded-t-[24px] shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`)

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center gap-1 ${isActive ? "text-brand" : "text-gray-500"}`}
          >
            <item.icon className="w-6 h-6" fill={isActive ? "currentColor" : "none"} />
            <span className={`text-[11px] ${isActive ? "font-semibold" : "font-medium"}`}>
              {item.label}
            </span>
          </Link>
        )
      })}
    </div>
  )
}


