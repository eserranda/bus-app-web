import { signOut } from "@/features/auth/auth.config"
import { Button } from "@/components/ui/button"

export function SignOutButton() {
  return (
    <form
      action={async () => {
        "use server"
        await signOut({ redirectTo: "/" })
      }}
    >
      <Button type="submit" variant="outline" className="w-full rounded-2xl">
        Sign out
      </Button>
    </form>
  )
}

