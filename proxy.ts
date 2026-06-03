import { NextResponse } from "next/server"

import { auth } from "@/features/auth/auth.config"
import type { Role } from "@/features/auth/types/auth"

const protectedRoutes = ["/account", "/history", "/tickets", "/rewards", "/booking"]
const adminRoutes = ["/admin"]
const superAdminRoutes = ["/super-admin"]
const authRoutes = ["/login"]

function startsWithRoute(pathname: string, routes: string[]) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`))
}

function getRequiredRoles(pathname: string): Role[] | null {
  if (startsWithRoute(pathname, superAdminRoutes)) {
    return ["super_admin"]
  }

  if (startsWithRoute(pathname, adminRoutes)) {
    return ["admin", "super_admin"]
  }

  if (startsWithRoute(pathname, protectedRoutes)) {
    return ["customer", "admin", "super_admin"]
  }

  return null
}

export default auth((request) => {
  const { pathname } = request.nextUrl
  const sessionUser = request.auth?.user

  if (startsWithRoute(pathname, authRoutes) && sessionUser) {
    return NextResponse.redirect(new URL("/home", request.nextUrl))
  }

  const requiredRoles = getRequiredRoles(pathname)

  if (!requiredRoles) {
    return NextResponse.next()
  }

  if (!sessionUser?.role) {
    const loginUrl = new URL("/login", request.nextUrl)
    loginUrl.searchParams.set("callbackUrl", pathname)
    return NextResponse.redirect(loginUrl)
  }

  if (!requiredRoles.includes(sessionUser.role)) {
    return NextResponse.redirect(new URL("/unauthorized", request.nextUrl))
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
