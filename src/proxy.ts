import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const { pathname } = request.nextUrl;

  // 1. Bypass Next.js internal static assets, public files, and API endpoints
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/images") ||
    pathname.startsWith("/videos") ||
    pathname.startsWith("/fichas-tecnicas") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  // 2. Identify if the incoming host is Capelton US
  const isUsHost =
    host.includes("capelton.us") ||
    host.includes("us.localhost") ||
    process.env.NEXT_PUBLIC_SITE_DOMAIN === "capelton.us";

  if (isUsHost) {
    // If the root "/" is requested from capelton.us, transparently rewrite to the native /us landing page
    if (pathname === "/") {
      return NextResponse.rewrite(new URL("/us", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
