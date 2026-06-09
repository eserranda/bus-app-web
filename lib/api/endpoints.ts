export const API_ENDPOINTS = {
  auth: {
    googleSync: "/api/auth/google-sync",
    refresh: "/api/auth/refresh",
    logout: "/api/auth/logout",
    me: "/api/me",
  },
  search: {
    search: "/api/search",
    cities: "/api/cities",
  },
  booking: {},
  tickets: {},
} as const
