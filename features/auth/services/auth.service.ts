import { mockUsers } from "@/features/auth/data/mock-users"
import type { AuthSessionPayload, GoogleLoginInput, User } from "@/features/auth/types/auth"

export interface AuthServiceContract {
  loginWithGoogle(input: GoogleLoginInput): Promise<AuthSessionPayload>
  refreshToken(refreshToken: string): Promise<AuthSessionPayload>
  logout(accessToken?: string): Promise<void>
  getCurrentUser(accessToken?: string): Promise<User | null>
}

const tokenPrefix = "mock_bus_auth"

function createMockTokens(userId: string) {
  return {
    accessToken: `${tokenPrefix}_access_${userId}`,
    refreshToken: `${tokenPrefix}_refresh_${userId}`,
  }
}

function resolveUserFromToken(token?: string) {
  if (!token?.startsWith(`${tokenPrefix}_`)) {
    return null
  }

  const userId = token.split("_").at(-1)
  return mockUsers.find((user) => user.id === userId) ?? null
}

export const authService: AuthServiceContract = {
  async loginWithGoogle(input) {
    const existingUser = mockUsers.find((user) => user.email === input.email)
    const user: User = existingUser ?? {
      id: input.providerAccountId,
      email: input.email,
      name: input.name,
      avatarUrl: input.avatarUrl,
      role: "customer",
    }

    return {
      user,
      ...createMockTokens(user.id),
    }
  },

  async refreshToken(refreshToken) {
    const user = resolveUserFromToken(refreshToken)

    if (!user) {
      throw new Error("Invalid refresh token")
    }

    return {
      user,
      ...createMockTokens(user.id),
    }
  },

  async logout() {},

  async getCurrentUser(accessToken) {
    return resolveUserFromToken(accessToken)
  },
}

