import type { DefaultSession, User as DefaultUser } from "next-auth"
import type { JWT as DefaultJWT } from "next-auth/jwt"

import type { Role } from "@/features/auth/types/auth"

type AppSessionUser = {
  id: string
  email: string
  name: string
  avatarUrl?: string
  role: Role
}

declare module "next-auth" {
  interface Session {
    user: AppSessionUser & DefaultSession["user"]
    accessToken?: string
    refreshToken?: string
  }

  interface User extends DefaultUser, AppSessionUser {}
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    user?: AppSessionUser
    accessToken?: string
    refreshToken?: string
  }
}
