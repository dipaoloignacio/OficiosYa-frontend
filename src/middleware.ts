import { NextResponse, type NextRequest } from "next/server";

const decodeJwtPayload = (token: string): { exp?: number; role?: string } | null => {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = JSON.parse(atob(base64)) as { exp?: number; role?: string };
    return decoded;
  } catch {
    return null;
  }
};

const isTokenValid = (token: string) => {
  const payload = decodeJwtPayload(token);
  if (!payload?.exp) return false;
  return payload.exp * 1000 > Date.now();
};

export function middleware(request: NextRequest) {
  const token = request.cookies.get("accessToken")?.value;
  const { pathname } = request.nextUrl;

  const isProtectedPath =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/orders/");

  if (isProtectedPath && (!token || !isTokenValid(token))) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const isAdminPath = pathname.startsWith("/dashboard/admin");
  if (isAdminPath) {
    const role = token ? decodeJwtPayload(token)?.role : null;
    if (role !== "admin") {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/cart", "/checkout", "/orders/:path*"],
};
