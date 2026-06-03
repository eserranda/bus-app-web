export type Role = "customer" | "admin" | "super_admin"

export type FutureRole = Role | "operator"

export type AuthProvider = "google" | "whatsapp" | "email" | "apple"

export type User = {
  id: string
  email: string
  name: string
  avatarUrl?: string
  role: Role
}

export type SessionUser = {
  id: string
  email: string
  role: Role
}

export type AuthTokens = {
  accessToken: string
  refreshToken: string
}

export type AuthSessionPayload = {
  user: User
} & AuthTokens

export type GoogleLoginInput = {
  provider: Extract<AuthProvider, "google">
  providerAccountId: string
  email: string
  name: string
  avatarUrl?: string
}

