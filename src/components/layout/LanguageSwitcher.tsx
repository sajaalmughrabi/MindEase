"use client";

import { useEffect, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Languages } from "lucide-react";
import { isLocale, LOCALE_COOKIE, localeLabels, locales, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  locale: Locale;
  label: string;
}

type AppRouter = ReturnType<typeof useRouter>;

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
 *
 * Back/Forward: history entries keep the language prefix they were visited with, and a switch
 * can only replace the current entry. So when Back/Forward lands on an entry in a different
 * language than the one being viewed, it is replaced (not pushed) with the same page in the
 * viewed language. Only the switcher changes the language; Back/Forward never does. Direct
 * visits, reloads and normal link navigation are left untouched.
 */
let pendingFragment: string | null = null;
/**
 * Language chosen in this tab: the language of the first page loaded, then whatever the switcher
 * selects. Normal links never change language, so only the switcher updates it.
 */
let chosenLocale: Locale | null = null;
/** Set by popstate when Back/Forward moves to another page; consumed once that page renders. */
let traversalPending = false;
/** Pathname of the page currently on screen, and the router of the layout showing it. */
let renderedPathname = "";
let activeRouter: AppRouter | null = null;
let initialLoadChecked = false;
let listening = false;

function localeOfPath(pathname: string): Locale | null {
  const segment = pathname.split("/")[1] ?? "";
  return isLocale(segment) ? segment : null;
}

function savedPreference(): Locale | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`));
  const value = match ? decodeURIComponent(match[1]) : "";
  return isLocale(value) ? value : null;
}

/** The current URL with its language prefix swapped to `target`, or null if no change is needed. */
function currentUrlIn(target: Locale): string | null {
  const { pathname, search, hash } = window.location;
  const current = localeOfPath(pathname);
  if (!current || current === target) return null;
  return `/${target}${pathname.slice(current.length + 1)}${search}${hash}`;
}

/** Replace the current entry with `url`, scrolling to its #fragment once the page is shown. */
function replaceWith(router: AppRouter, url: string) {
  if (localeOfPath(url) === localeOfPath(renderedPathname)) {
    router.replace(url); // same layout: Next.js scrolls to the #fragment itself
    return;
  }
  // Crossing languages: Next.js won't scroll to the #fragment, the effect below does.
  const hashIndex = url.indexOf("#");
  if (hashIndex !== -1 && hashIndex < url.length - 1) pendingFragment = url.slice(hashIndex);
  router.replace(url, { scroll: false });
}

/**
 * Registered once per document and never removed: Next.js may render the restored page before
 * or during popstate, unmounting the old layout (and any listener it owned) along the way.
 */
function onPopState(event: PopStateEvent) {
  if (window.location.pathname === renderedPathname) {
    // Either an in-page #anchor change (same language: nothing to do), or Next.js has already
    // rendered the restored entry, which can happen before popstate fires. Correct it now.
    const next = chosenLocale && currentUrlIn(chosenLocale);
    const router = activeRouter;
    if (next && router) window.setTimeout(() => replaceWith(router, next), 0);
    return;
  }
  if (event.state === null) {
    // Entries created by plain in-page anchors (e.g. "#contact", the skip link) have no Next.js
    // state, and Next.js ignores popstate for them: reaching one from another page would change
    // the URL but keep the old page on screen. Load it here, in the chosen language.
    const { pathname, search, hash } = window.location;
    const next = (chosenLocale && currentUrlIn(chosenLocale)) || `${pathname}${search}${hash}`;
    if (activeRouter) replaceWith(activeRouter, next);
    return;
  }
  // Next.js restores this entry; its language is corrected once it has rendered (effect below).
  traversalPending = true;
}

export function LanguageSwitcher({ locale, label }: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname() ?? `/${locale}`;
  const target = locales.find((l) => l !== locale) ?? locale;
  const rest = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "");
  const href = `/${target}${rest}`;

  // Keep Back/Forward in the chosen language (see the note above).
  useEffect(() => {
    const correctTo = (language: Locale | null) => {
      const next = language && currentUrlIn(language);
      if (next) replaceWith(router, next);
    };

    // First mount in this document: record the starting language. A direct visit, reload or
    // link keeps the URL's language; a full-page Back/Forward load uses the saved choice instead.
    if (!initialLoadChecked) {
      initialLoadChecked = true;
      renderedPathname = window.location.pathname;
      const urlLocale = localeOfPath(window.location.pathname);
      const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      chosenLocale = navigation?.type === "back_forward" ? (savedPreference() ?? urlLocale) : urlLocale;
      correctTo(chosenLocale);
    }
    if (!listening) {
      listening = true;
      window.addEventListener("popstate", onPopState, true);
    }

    // Page restored from the back/forward cache: its in-memory choice may be older than one made
    // on a later page load, so the saved preference wins (as for a full Back/Forward load).
    const onPageShow = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      chosenLocale = savedPreference() ?? chosenLocale;
      correctTo(chosenLocale);
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [router]);

  // After Back/Forward has rendered (route change, or this header mounting in the restored
  // language's layout), bring the page back to the chosen language if it differs.
  useEffect(() => {
    // A layout that is being replaced by the other language's layout can still see the new
    // pathname for a moment; only the layout that matches the URL's language may act.
    if (localeOfPath(pathname) !== locale) return;
    renderedPathname = pathname;
    activeRouter = router;
    if (!traversalPending) return;
    traversalPending = false;
    const next = chosenLocale && currentUrlIn(chosenLocale);
    if (!next) return;
    // Deferred so it runs after Next.js has finished restoring the entry (this effect can run
    // inside its popstate handler); a navigation started during the restore is dropped.
    const timer = window.setTimeout(() => replaceWith(router, next), 0);
    return () => window.clearTimeout(timer);
  }, [pathname, locale, router]);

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

    chosenLocale = target;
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
