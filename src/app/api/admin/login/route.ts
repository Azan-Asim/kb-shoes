import { NextResponse } from "next/server";
import {
  DASHBOARD_COOKIE,
  getDashboardPassword,
  getDashboardSecret,
  getDashboardUsername,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { email?: string; password?: string };
  const username = getDashboardUsername();
  const password = getDashboardPassword();
  const secret = getDashboardSecret();

  if (!username || !password || !secret) {
    return NextResponse.json({ success: false, message: "Dashboard auth is not configured." }, { status: 500 });
  }

  if (body.email !== username || body.password !== password) {
    return NextResponse.json({ success: false, message: "Invalid credentials." }, { status: 401 });
  }

  const response = NextResponse.json({ success: true });
  response.cookies.set(DASHBOARD_COOKIE, secret, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });

  return response;
}
