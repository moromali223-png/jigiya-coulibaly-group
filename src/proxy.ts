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

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
