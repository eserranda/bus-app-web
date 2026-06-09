// ============================================================
// NEXT-AUTH.D.TS — TypeScript Declaration untuk Auth.js
// ============================================================
// Semua property pakai snake_case untuk konsistensi dengan BE (Go).

import { DefaultSession } from "next-auth";
import "next-auth/jwt";

// ─── 1. EXTEND SESSION TYPE ───
declare module "next-auth" {
  interface Session {
    /**
     * JWT access_token dari BE.
     * Dipakai oleh getApiClient() di setiap request ke BE.
     * Format: Bearer <access_token>
     */
    access_token?: string;

    /**
     * User object — extend DefaultSession user
     */
    user: {
      id: string;           // UUID dari BE
      email: string;
      name: string;
      image?: string;       // Avatar URL dari Google
      avatar_url?: string;
      role?: string;        // Role code: "customer", "admin", dll
    } & DefaultSession["user"];
  }

  /**
   * User type saat login pertama (dari provider)
   */
  interface User {
    id: string;
    email: string;
    name: string;
    image?: string;
    role?: string;
  }
}

// ─── 2. EXTEND JWT TOKEN TYPE ───
declare module "next-auth/jwt" {
  interface JWT {
    /**
     * access_token dari BE — disimpan di JWT Auth.js
     */
    access_token?: string;

    /**
     * refresh_token dari BE — disimpan di JWT Auth.js
     * Hanya dipakai server-side
     */
    refresh_token?: string;

    /**
     * User ID (UUID) dari database BE
     */
    user_id?: string;

    /**
     * Role code user dari BE
     */
    role?: string;

    /**
     * Data user lengkap dari BE (tersimpan di JWT)
     * Dipakai untuk isi session.user
     */
    user_profile?: {
      id?: string;
      name?: string;
      email?: string;
      avatar_url?: string;
      role?: string;
    };
  }
}
