import { handlers } from "@/features/auth";

// ─── 12. EXPORT HANDLERS UNTUK API ROUTE ───
// handlers adalah objek yang berisi fungsi untuk setiap method HTTP (GET, POST, dll)
// Kita export handler GET dan POST untuk digunakan di route.ts

export const { GET, POST } = handlers

