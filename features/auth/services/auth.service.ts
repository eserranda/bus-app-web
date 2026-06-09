// ============================================================
// AUTH.SERVICE.TS — Service Layer untuk Auth
// ============================================================
// Semua property pakai snake_case untuk konsistensi dengan BE (Go).

import { getApiClient } from "@/lib/api/client";
import type { GoogleLoginInput, AuthResponse } from "@/features/auth/types/auth";

// ─── 1. CEK MODE DARI ENV ───
const SERVICE_MODE = process.env.AUTH_SERVICE_MODE || "mock";

/**
 * Sync user dengan BE setelah login Google.
 */
export async function syncGoogleUser(input: GoogleLoginInput): Promise<AuthResponse> {
  // ─── 2. MOCK MODE ───
  if (SERVICE_MODE === "mock") {
    console.log("[Auth Service] MOCK MODE — returning fake data for:", input.email);
    return {
      user: {
        id: "mock-user-001",
        email: input.email,
        name: input.name || "Mock User",
        avatar_url: input.avatar_url || "",
        role: "customer",
        // permissions: ["routes.read", "buses.read", "bookings.read"],
      },
      access_token: "mock-access-token-xxx",
      refresh_token: "mock-refresh-token-xxx",
    };
  }

  // ─── 3. API MODE — PANGGIL BE ───
  console.log("[Auth Service] API MODE — syncing with BE for:", input.email);

  try {
    const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ;
    const response = await fetch(`${API_BASE_URL}/api/auth/google-sync`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new Error(`BE sync failed: ${response.status} - ${JSON.stringify(errorBody)}`);
    }

    const data: AuthResponse = await response.json();
    console.log("[Auth Service] BE sync success. userId:", data.user?.id);
    return data;
  } catch (error) {
    console.error("[Auth Service] BE sync error:", error);
    throw error;
  }
}

/**
 * Ambil data user yang sedang login dari BE.
 * Token di-attach otomatis oleh getApiClient().
 */
export async function getCurrentUser() {
  try {
    const client = await getApiClient();
    const data = await client.get<{ user: unknown }>("/me");
    return data.user;
  } catch (error) {
    console.error("[Auth Service] Failed to get current user:", error);
    throw error;
  }
}

/**
 * Refresh access_token yang sudah expired.
 * Dipanggil saat API call return 401.
 */
export async function refreshAccessToken(refresh_token: string): Promise<string> {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  const response = await fetch(`${API_BASE_URL}/api/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token }),
  });

  if (!response.ok) {
    throw new Error("Failed to refresh token");
  }

  const data = await response.json();
  return data.access_token;
}
