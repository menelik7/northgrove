import { NextResponse, type NextRequest } from "next/server";
import { LOCALES } from "./app/[lang]/i18n-config";

// Next 16 renamed middleware.ts → proxy.ts. Per the handoff, English is served
// at the canonical root "/" (not "/en"), so "/" is REWRITTEN to the /en route
// (the URL stays "/"). Nynorsk lives at "/no". First-time visitors always get
// English regardless of Accept-Language; only an explicit toggle (which sets the
// NEXT_LOCALE cookie) sends a returning visitor to "/no".

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Already locale-prefixed (/en, /no, and any sub-paths): pass through.
  const hasLocalePrefix = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocalePrefix) return;

  // Only "/" reaches here in this single-page site.
  const remembered = request.cookies.get("NEXT_LOCALE")?.value;
  const url = request.nextUrl.clone();

  if (remembered === "no") {
    // Returning Nynorsk visitor → their canonical URL.
    url.pathname = "/no";
    return NextResponse.redirect(url);
  }

  // Default English, served at "/" via an internal rewrite so the URL stays "/".
  url.pathname = "/en";
  return NextResponse.rewrite(url);
}

export const config = {
  // Run on everything except Next internals and static assets (any path with a
  // file extension, plus the favicon/images folders).
  matcher: ["/((?!_next|favicon|images|.*\\..*).*)"],
};
