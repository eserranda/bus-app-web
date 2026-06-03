export type { Role, User } from "@/features/auth/types/auth"

export type UserProfile = {
  id: string
  name: string
  email: string
  phone?: string
  avatarUrl?: string
}

