import type { ReactNode } from "react"

import BottomNav from "@/components/shared/layout/BottomNav"

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="pb-17">{children}</div>
      <BottomNav />
    </>
  )
}

