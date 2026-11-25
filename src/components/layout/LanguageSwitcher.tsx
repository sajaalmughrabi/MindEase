"use client";

import { useEffect, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { LOCALE_COOKIE, localeLabels, locales, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
}

/**
 * Swaps the locale segment of the current URL, keeping the visitor on the equivalent page.
 *
 * Switching language REPLACES the current history entry instead of adding one, so browser
 * Back returns to the page visited before the switch (not the same page in the old language).
 * The current query string and #fragment are carried over; they are read at click time from
 * window.location so server and client render the same href.
 *
 * Fragments: switching locale crosses root layouts (/en ↔ /ar), and Next.js renders the new
 * page at the top without scrolling to the #fragment. So when a fragment is present we navigate
 * with { scroll: false } and scroll to the element ourselves once the new-locale header mounts.
 * The target's existing `scroll-margin-top` keeps it clear of the sticky header, and the CSS
 * `scroll-behavior` (auto under prefers-reduced-motion) decides whether the scroll is smooth.
 */
let pendingFragment: string | null = null;

export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname() ?? `/${locale}`;
  const target = locales.find((l) => l !== locale) ?? locale;
  const rest = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "");
  const href = `/${target}${rest}`;

  // After a language switch that carried a #fragment, scroll to it on the new-language page.
  useEffect(() => {
    const fragment = pendingFragment;
    if (!fragment || window.location.hash !== fragment) return;
    pendingFragment = null;

    const id = decodeURIComponent(fragment.slice(1));
    // Timer-based polling rather than requestAnimationFrame, which does not run in background tabs.
    let timer = 0;
    let attempts = 0;
    const scrollWhenReady = () => {
      // The previous page can stay in the DOM (hidden) for fast Back navigation, so the same id
      // may exist twice: pick the visible one.
      const element = [...document.querySelectorAll<HTMLElement>(`[id="${CSS.escape(id)}"]`)].find(
        (candidate) => candidate.getClientRects().length > 0,
      );
      if (element) {
        element.scrollIntoView({ block: "start" });
      } else if (++attempts < 60) {
        timer = window.setTimeout(scrollWhenReady, 16); // wait (max ~1s) for the page to render
      }
    };
    timer = window.setTimeout(scrollWhenReady, 0);
    return () => window.clearTimeout(timer);
  }, [locale]);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // Let the browser handle "open in new tab/window" (modifier keys or non-primary button).
    // The new tab's URL already carries the language, so the current tab's preference is left alone.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    // Language preference only (see Privacy Policy). Marked Secure when served over HTTPS.
    const secure = window.location.protocol === "https:" ? "; secure" : "";
    document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax${secure}`;

    event.preventDefault();
    const { search, hash } = window.location;
    if (hash.length > 1) {
      pendingFragment = hash;
      router.replace(`${href}${search}${hash}`, { scroll: false });
    } else {
      router.replace(`${href}${search}`);
    }
  };

  return (
    <Link
      href={href}
      replace
      hrefLang={target}
      lang={target}
      aria-label={`${label}: ${localeLabels[target]}`}
      onClick={handleClick}
      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-teal/20 bg-white/60 px-4 text-sm font-medium text-teal transition-colors duration-200 hover:border-teal/40 hover:bg-mint"
    >
      <Languages aria-hidden="true" className="size-4 text-sage" />
      {localeLabels[target]}
    </Link>
  );
}
