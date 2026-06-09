"use client"

import { Button } from "@/components/ui/button"
import { handleLogout } from "@/features/auth/actions"
import { useTransition } from "react"

export function SignOutButton() {
  const [isPending, startTransition] = useTransition()

  return (
     <Button 
      onClick={() => startTransition(() => handleLogout())}
      disabled={isPending}
      variant="outline" 
      className="w-full rounded-2xl"
    >
      {isPending ? "Logging out..." : "Sign out"}
    </Button>
  )
}
 