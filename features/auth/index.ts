// ============================================================
// FEATURES/AUTH/INDEX.TS — Auth Feature Exports
// ============================================================
// Fungsinya: Central export point untuk semua auth-related items.
// Component/page lain import dari sini: import { auth } from "@/features/auth"

import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

// ✅ Initialize NextAuth dengan config kita
export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);

// ✅ Export auth config juga (kalau butuh akses langsung)
export { authConfig } from "./auth.config";

// ✅ Export auth service
export * as authService from "./services/auth.service";

// ✅ Export types
export type {
  AuthProvider,
  AuthResponse,
  AuthSessionPayload,
  AuthTokens,
  GoogleLoginInput,
  // PermissionCode,
  Role,
  SessionUser,
  User,
} from "./types/auth";
