export type Role = "customer" | "admin" | "admin_viewer" | "super_admin" | "operator"

export type AuthProvider = "google" | "whatsapp" | "email" | "apple"

export type User = {
  id: string
  email: string
  name: string
  avatar_url?: string
  role: Role
  permissions?: string[]
}

export type SessionUser = {
  id: string
  email: string
  role: Role
  permissions: string[]
}

export type AuthTokens = {
  access_token: string
  refresh_token: string
}

export type AuthSessionPayload = {
  user: User
} & AuthTokens

// Response dari BE (snake_case konsisten dengan Go)
export type AuthResponse = {
  user: User
  access_token: string
  refresh_token: string
}

export type GoogleLoginInput = {
  provider: Extract<AuthProvider, "google">
  provider_account_id: string
  id_token?: string
  email: string
  name: string
  avatar_url?: string
}

// coming soon
export type AppleLoginInput = {
  provider: Extract<AuthProvider, "apple">
  provider_account_id: string
  id_token?: string
  email: string
  name: string
}
