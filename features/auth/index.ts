export { handlers,auth, signIn, signOut } from "@/features/auth/auth.config"
export { authService } from "@/features/auth/services/auth.service"
export type {
  AuthProvider,
  AuthSessionPayload,
  AuthTokens,
  GoogleLoginInput,
  Role,
  SessionUser,
  User,
} from "@/features/auth/types/auth"

