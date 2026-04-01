import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const publicRoutes = ["/login"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const access = req.cookies.get("access")?.value;

  const isPublic = publicRoutes.some((route) => pathname.startsWith(route));

  if (!access && !isPublic) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  if (access && pathname.startsWith("/login")) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|images|.*\\.png$|.*\\.jpg$|.*\\.svg$).*)"],
};