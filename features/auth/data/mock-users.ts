import type { User } from "@/features/auth/types/auth"

export const mockUsers: User[] = [
  {
    id: "1",
    email: "customer@example.com",
    name: "Customer Demo",
    avatar_url: "https://api.dicebear.com/9.x/initials/svg?seed=Customer%20Demo",
    role: "customer",
  },
  {
    id: "2",
    email: "admin@example.com",
    name: "Admin Demo",
    avatar_url: "https://api.dicebear.com/9.x/initials/svg?seed=Admin%20Demo",
    role: "admin",
  },
  {
    id: "3",
    email: "superadmin@example.com",
    name: "Super Admin Demo",
    avatar_url: "https://api.dicebear.com/9.x/initials/svg?seed=Super%20Admin%20Demo",
    role: "super_admin",
  },
]


