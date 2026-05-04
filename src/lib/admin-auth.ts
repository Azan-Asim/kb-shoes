import { NextRequest } from "next/server";

export const DASHBOARD_COOKIE = "kb-dashboard-session";

export function getDashboardUsername() {
  return process.env.ADMIN_DASHBOARD_USERNAME ?? "";
}

export function getDashboardPassword() {
  return process.env.ADMIN_DASHBOARD_PASSWORD ?? "";
}

export function getDashboardSecret() {
  return process.env.ADMIN_DASHBOARD_SECRET ?? "";
}

export function hasDashboardAccess(request: NextRequest) {
  const secret = getDashboardSecret();
  if (!secret) return false;

  return request.cookies.get(DASHBOARD_COOKIE)?.value === secret;
}
