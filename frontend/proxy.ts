import { NextRequest, NextResponse } from "next/server";

const PUBLIC_ADMIN_PAGES = [
  "/admin/login",
  "/admin/forgot-password",
  "/admin/reset-password",
];

const isTokenAlive = (token?: string) => {
  if (!token) return false;

  try {
    const payload = token.split(".")[1];
    const data = JSON.parse(
      atob(payload.replace(/-/g, "+").replace(/_/g, "/")),
    ) as { exp?: number };

    return typeof data.exp === "number" && data.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get("accessToken")?.value;

  if (PUBLIC_ADMIN_PAGES.includes(pathname)) {
    if (pathname === "/admin/login" && isTokenAlive(token)) {
      return NextResponse.redirect(new URL("/admin", req.url));
    }

    return NextResponse.next();
  }

  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
