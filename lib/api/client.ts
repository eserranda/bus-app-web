// ============================================================
// CLIENT.TS — API Client dengan Auto-Attach JWT Token
// ============================================================
// Semua property pakai snake_case untuk konsistensi dengan BE (Go).

import { auth } from "@/features/auth";

/**
 * Mengambil base URL API dari environment variable
 */
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:9595";

/**
 * Factory function: membuat API client dengan token dari session.
 * Dipanggil di SERVER COMPONENT saja (pakai async/await).
 *
 * Cara pakai:
 * ```ts
 * const client = await getApiClient();
 * const tickets = await client.get("/tickets");
 * ```
 */
export async function getApiClient() {
  // ─── 1. AMBIL SESSION DARI AUTH.JS ───
  const session = await auth();

  // ─── 2. SIAPKAN HEADERS DEFAULT ───
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // ─── 3. ATTACH JWT TOKEN KALAU ADA SESSION ───
  // Format: Authorization: Bearer <access_token>
  // ✅ Pakai snake_case (konsisten dengan BE)
  if (session?.access_token) {
    headers["Authorization"] = `Bearer ${session.access_token}`;
  }

  // ─── 4. RETURN OBJEK CLIENT DENGAN METHOD HTTP ───
  return {
    /**
     * GET request — mengambil data dari BE
     */
    get: async <T = unknown>(url: string): Promise<T> => {
      const response = await fetch(`${API_BASE_URL}/api${url}`, {
        method: "GET",
        headers,
        cache: "no-store",
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new APIError(response.status, errorBody);
      }

      return response.json();
    },

    /**
     * POST request — membuat data baru
     */
    post: async <T = unknown>(url: string, body: unknown): Promise<T> => {
      const response = await fetch(`${API_BASE_URL}/api${url}`, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        cache: "no-store",
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new APIError(response.status, errorBody);
      }

      return response.json();
    },

    /**
     * PUT request — update data yang sudah ada
     */
    put: async <T = unknown>(url: string, body: unknown): Promise<T> => {
      const response = await fetch(`${API_BASE_URL}/api${url}`, {
        method: "PUT",
        headers,
        body: JSON.stringify(body),
        cache: "no-store",
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new APIError(response.status, errorBody);
      }

      return response.json();
    },

    /**
     * DELETE request — menghapus data
     */
    delete: async <T = unknown>(url: string): Promise<T> => {
      const response = await fetch(`${API_BASE_URL}/api${url}`, {
        method: "DELETE",
        headers,
        cache: "no-store",
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new APIError(response.status, errorBody);
      }

      return response.json();
    },
  };
}

/**
 * Custom error class untuk response API.
 */
export class APIError extends Error {
  public status: number;
  public body: unknown;

  constructor(status: number, body: unknown) {
    const message =
      typeof body === "object" && body !== null && "error" in body
        ? (body as Record<string, string>).error
        : `HTTP ${status}`;

    super(message);
    this.name = "APIError";
    this.status = status;
    this.body = body;
  }

  /** Check apakah ini error "token expired" */
  get isTokenExpired(): boolean {
    return this.status === 401;
  }

  /** Check apakah ini error "akses ditolak" */
  get isForbidden(): boolean {
    return this.status === 403;
  }
}

/**
 * Simple client TANPA token — untuk panggil public API.
 */
export const publicClient = {
  get: async <T = unknown>(url: string): Promise<T> => {
    const response = await fetch(`${API_BASE_URL}/api${url}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      cache: "force-cache",
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => ({}));
      throw new APIError(response.status, errorBody);
    }

    return response.json();
  },
};
