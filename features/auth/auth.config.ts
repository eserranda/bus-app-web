// ============================================================
// AUTH.CONFIG.TS — Konfigurasi Auth.js v5 (NextAuth)
// ============================================================
// Semua property pakai snake_case untuk konsistensi dengan BE (Go).

import type { NextAuthConfig } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import { cookies } from "next/headers";
import { toast } from "sonner";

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
        const cookieStore = await cookies();
        const deviceInfoCookie = cookieStore.get("auth_device_info");
        const deviceInfo = deviceInfoCookie?.value || "unknown";

        const payload = {
          provider: "google",
          provider_account_id: account.providerAccountId,
          id_token: account.id_token,
          email: user.email,
          name: user.name,
          avatar_url: user.image,
          device_info: deviceInfo,
        };

        const response = await fetch(`${API_BASE_URL}/api/auth/google-sync`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          toast.error("Login Gagal: Tidak bisa sinkron dengan server")
          console.error("[Auth SignIn] BE returned error:", response.status);
          return false; // ← blokir login jika BE error
        }

        const data = await response.json();

        (account as any).access_token = data.access_token;
        (account as any).refresh_token = data.refresh_token;
        (account as any).user_id = data.user?.id;
        (account as any).user_profile = data.user;

        return true;
      } catch (error) {
        toast.error("Login Gagal: Tidak bisa menghubungi server")
        console.error("[Auth SignIn] Failed to sync with BE:", error);
        return false; // ← blokir login jika BE tidak bisa dihubungi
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
    error: "/login",
  },

  session: {
    strategy: "jwt",
  },
};
