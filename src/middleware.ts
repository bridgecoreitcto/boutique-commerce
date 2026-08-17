import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const SUPPORTED_LOCALES = ["en", "hi", "te", "ta", "kn", "ml", "mr", "bn", "gu", "pa"];
const DEFAULT_LOCALE = "en";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Skip static assets, internal Next.js paths, api routes, favicon
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".") ||
    pathname === "/favicon.ico"
  ) {
    return NextResponse.next();
  }

  // 2. Refresh Supabase Auth Session and retrieve authenticated user
  const { response: sessionResponse, user } = await updateSession(request);

  // 3. Admin routes access control and protection
  if (pathname.startsWith("/admin")) {
    const isLoginPage = pathname === "/admin/login";

    // If unauthenticated user tries to access protected admin dashboard routes
    if (!isLoginPage && !user) {
      const loginRedirect = NextResponse.redirect(new URL("/admin/login", request.url));
      // Propagate refreshed session cookies
      sessionResponse.cookies.getAll().forEach((cookie) => {
        loginRedirect.cookies.set(cookie.name, cookie.value);
      });
      return loginRedirect;
    }

    // If authenticated user accesses /admin/login, redirect to /admin dashboard
    if (isLoginPage && user) {
      const dashboardRedirect = NextResponse.redirect(new URL("/admin", request.url));
      sessionResponse.cookies.getAll().forEach((cookie) => {
        dashboardRedirect.cookies.set(cookie.name, cookie.value);
      });
      return dashboardRedirect;
    }

    return sessionResponse;
  }

  // 4. Check if pathname is missing a locale prefix
  const pathnameIsMissingLocale = SUPPORTED_LOCALES.every(
    (locale) => !pathname.startsWith(`/${locale}/`) && pathname !== `/${locale}`
  );

  if (pathnameIsMissingLocale) {
    const locale = DEFAULT_LOCALE;
    const redirectUrl = new URL(
      `/${locale}${pathname.startsWith("/") ? "" : "/"}${pathname}`,
      request.url
    );
    redirectUrl.search = request.nextUrl.search;
    return NextResponse.redirect(redirectUrl);
  }

  return sessionResponse;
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
