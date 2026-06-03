import type { ReactNode } from "react"

export function Sidebar({ children }: { children?: ReactNode }) {
  return <aside className="rounded-[20px] bg-white p-4 shadow-sm">{children}</aside>
}

