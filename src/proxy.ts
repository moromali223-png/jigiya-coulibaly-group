import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { i18nConfig } from "@/i18n/config";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") {
    return NextResponse.redirect(
      new URL(`/${i18nConfig.defaultLocale}`, request.url)
    );
  }

  // Handle accidentally duplicated URLs pasted by users/clients
  // e.g. /https://jigiya-group.vercel.app or /https:/jigiya-group.vercel.app
  if (
    pathname.startsWith("/https:/") ||
    pathname.startsWith("/http:/") ||
    pathname.startsWith("/https%3A") ||
    pathname.startsWith("/http%3A")
  ) {
    return NextResponse.redirect(
      new URL(`/${i18nConfig.defaultLocale}`, request.url),
      301
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|images/|logos/|uploads/|api/|sitemap.xml|robots.txt).*)",
  ],
};
