import NextAuth from "next-auth"
import Google from "next-auth/providers/google"

import { authService } from "@/features/auth/services/auth.service"

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [Google],
  pages: {
    signIn: "/login",
    error: "/login",
  },
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, account, profile }) {
      if (account?.provider === "google" && profile?.email) {
        const payload = await authService.loginWithGoogle({
          provider: "google",
          providerAccountId: account.providerAccountId,
          email: profile.email,
          name: profile.name ?? profile.email,
          avatarUrl: profile.picture,
        })

        token.user = {
          id: payload.user.id,
          email: payload.user.email,
          name: payload.user.name,
          avatarUrl: payload.user.avatarUrl,
          role: payload.user.role,
        }
        token.accessToken = payload.accessToken
        token.refreshToken = payload.refreshToken
      }

      return token
    },

    async session({ session, token }) {
      if (token.user) {
        session.user.id = token.user.id
        session.user.email = token.user.email
        session.user.name = token.user.name
        session.user.avatarUrl = token.user.avatarUrl
        session.user.role = token.user.role
      }

      session.accessToken = token.accessToken
      session.refreshToken = token.refreshToken

      return session
    },
  },
})


