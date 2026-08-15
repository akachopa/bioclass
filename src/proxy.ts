import { auth } from "@/auth";
import { homePathForRole } from "@/lib/permissions";
import { NextResponse } from "next/server";

const publicPaths = ["/", "/login", "/register", "/forgot-password"];

export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isPublic =
    publicPaths.includes(pathname) ||
    pathname.startsWith("/api/auth") ||
    pathname.startsWith("/uploads") ||
    pathname.startsWith("/icons") ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/sw.js";

  if (isPublic) return NextResponse.next();

  if (!req.auth?.user) {
    const login = new URL("/login", req.nextUrl.origin);
    login.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(login);
  }

  const role = req.auth.user.role;
  if (pathname.startsWith("/teacher") && role !== "TEACHER" && role !== "SUPER_ADMIN") {
    return NextResponse.redirect(new URL(homePathForRole(role), req.nextUrl.origin));
  }
  if (pathname.startsWith("/student") && role !== "STUDENT" && role !== "SUPER_ADMIN") {
    return NextResponse.redirect(new URL(homePathForRole(role), req.nextUrl.origin));
  }
  if (
    pathname.startsWith("/admin") &&
    role !== "SUPER_ADMIN" &&
    role !== "SCHOOL_ADMIN"
  ) {
    return NextResponse.redirect(new URL(homePathForRole(role), req.nextUrl.origin));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
