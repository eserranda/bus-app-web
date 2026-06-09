// ============================================================
// AUTH.CONFIG.TS — Konfigurasi Auth.js v5 (NextAuth)
// ============================================================
// Semua property pakai snake_case untuk konsistensi dengan BE (Go).

import type { NextAuthConfig } from "next-auth";
import GoogleProvider from "next-auth/providers/google";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:9595";

export const authConfig: NextAuthConfig = {
  providers: [
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID!,
      clientSecret: process.env.AUTH_GOOGLE_SECRET!,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider !== "google") return true;

      try {
        console.log("[Auth SignIn] Syncing user with BE...");

        const payload = {
          provider: "google",
          provider_account_id: account.providerAccountId,
          id_token: account.id_token,
          email: user.email,
          name: user.name,
          avatar_url: user.image,
        };

        console.log("[Auth SignIn] Sending payload to BE:", JSON.stringify(payload, null, 2));

        const response = await fetch(`${API_BASE_URL}/api/auth/google-sync`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          console.error("[Auth SignIn] BE returned error:", response.status);
          return true;
        }

        const data = await response.json();

        console.log("[Auth SignIn] BE Response:", JSON.stringify(data, null, 2));

        // Simpan data BE ke account sementara.
        // Data ini hanya tersedia di callback jwt() saat login pertama.
        (account as any).access_token = data.access_token; // Access token 
        (account as any).refresh_token = data.refresh_token; // Refresh token
        (account as any).user_id = data.user?.id; // User ID dari BE
        (account as any).user_profile = data.user; // Profil user dari BE (id, name, email, avatar_url, role)

        return true;
      } catch (error) {
        console.error("[Auth SignIn] Failed to sync with BE:", error);
        return true;
      }
    },

    async jwt({ token, account }) {
      // Hanya berjalan saat login pertama / OAuth callback.
      // Account membawa hasil sync dari BE yang disimpan di signIn().
      if (account) {
        token.access_token = (account as any).access_token as string;
        token.refresh_token = (account as any).refresh_token as string;
        token.user_id = (account as any).user_id as string;
        token.user_profile = (account as any).user_profile;
      }

      return token;
    },

    async session({ session, token }) {
      // Expose access_token agar FE bisa memanggil BE.
      session.access_token = token.access_token as string;

      // Jangan expose refresh_token ke session client.
      // refresh_token tetap disimpan di JWT token Auth.js untuk server-side logout/refresh.
      if (token.user_profile) {
        session.user = {
          ...session.user,
          id: (token.user_profile as any).id,
          name: (token.user_profile as any).name,
          email: (token.user_profile as any).email,
          image: (token.user_profile as any).avatar_url,
          role: (token.user_profile as any).role,
        };
      } else {
        session.user.id = token.user_id as string;
      }

      // const user_profile = token.user_profile as
      //   | {
      //     id?: string;
      //     name?: string;
      //     email?: string;
      //     avatar_url?: string;
      //     role?: string;
      //   }
      //   | undefined;

      // if (user_profile) {
      //   // Simpan data user dari BE ke session.user.
      //   session.user = {
      //     ...session.user,
      //     id: user_profile.id ?? (token.user_id as string),
      //     name: user_profile.name ?? session.user.name,
      //     email: user_profile.email ?? session.user.email,
      //     image: user_profile.avatar_url ?? session.user.image,
      //     avatar_url: user_profile.avatar_url,
      //     role: user_profile.role,
      //   };
      // } else if (token.user_id) {
      //   session.user.id = token.user_id as string;
      // }

      return session;
    },
  },

  pages: {
    signIn: "/login",
    error: "/login/error",
  },

  session: {
    strategy: "jwt",
  },
};
