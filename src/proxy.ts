import { NextRequest, NextResponse } from "next/server";
import { DASHBOARD_COOKIE, getDashboardSecret } from "@/lib/admin-auth";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  if (!pathname.startsWith("/admin") || pathname.startsWith("/admin/login")) {
    return NextResponse.next();
  }

  const secret = getDashboardSecret();
  if (!secret) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const session = request.cookies.get(DASHBOARD_COOKIE)?.value;
  if (session !== secret) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
