import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "dandaano_session";
const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "change-me-in-env");

async function getSessionFromRequest(request) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const verified = await jwtVerify(token, JWT_SECRET);
    return verified.payload;
  } catch {
    return null;
  }
}

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const session = await getSessionFromRequest(request);

  const protectedPaths = ["/doctor", "/admin"];
  const needsAuth = protectedPaths.some((path) => pathname === path || pathname.startsWith(`${path}/`));

  if (needsAuth && !session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if ((pathname === "/login" || pathname === "/register") && session) {
    if (session.role === "Doctor") return NextResponse.redirect(new URL("/doctor", request.url));
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  if ((pathname === "/doctor" || pathname.startsWith("/doctor/")) && session && session.role !== "Doctor") {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  if ((pathname === "/admin" || pathname.startsWith("/admin/")) && session && session.role !== "Admin") {
    return NextResponse.redirect(new URL("/doctor", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/doctor/:path*", "/admin/:path*", "/login", "/register"],
};
