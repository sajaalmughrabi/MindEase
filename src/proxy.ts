import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, locales, type Locale } from "@/i18n/config";
import { ARTICLE_SLUGS } from "@/content/library/types";

function detectLocale(request: NextRequest): Locale {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (saved && isLocale(saved)) return saved;

  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { lang } of preferred) {
    if (isLocale(lang)) return lang;
  }
  return defaultLocale;
}

const ARTICLE_PATH = /^\/(en|ar)\/calm-hub\/([^/]+)\/?$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) {
    // Unknown article slugs: the article route is partially prerendered, so its shell (and a
    // 200 status) would be sent before the page can call notFound(). Rewrite to the locale
    // catch-all instead, which responds with a real 404 and the localized not-found page.
    const article = pathname.match(ARTICLE_PATH);
    if (article && !(ARTICLE_SLUGS as readonly string[]).includes(article[2])) {
      request.nextUrl.pathname = `/${article[1]}/calm-hub/${article[2]}/not-found`;
      return NextResponse.rewrite(request.nextUrl);
    }
    return;
  }

  request.nextUrl.pathname = `/${detectLocale(request)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next.js internals, API routes and files with an extension (e.g. favicon.ico).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
