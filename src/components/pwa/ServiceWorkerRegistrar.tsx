"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { Locale } from "@/i18n/config";

const enabled = process.env.NODE_ENV === "production";

/**
 * Registers the service worker (public/sw.js) in production builds, then asks it to save the
 * home and SOS Relief pages in the current language, and each page the visitor opens, so they
 * also open offline.
 *
 * In development the worker would cache files that change on every edit, so any worker left
 * over from a production test on localhost is removed instead.
 */
export function ServiceWorkerRegistrar({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;

    if (!enabled) {
      navigator.serviceWorker.getRegistrations().then((registrations) => registrations.forEach((r) => r.unregister()));
      return;
    }

    let cancelled = false;
    const register = () => {
      navigator.serviceWorker
        .register("/sw.js", { scope: "/", updateViaCache: "none" })
        .then(() => navigator.serviceWorker.ready)
        .then((registration) => {
          if (!cancelled) registration.active?.postMessage({ type: "warm", locale });
        })
        .catch(() => {
          // Offline support is an enhancement; the site works the same without it.
        });
    };

    // Register after the page has finished loading, so it never slows the first visit.
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", register);
    };
  }, [locale]);

  // Save each page opened in the app, a moment after it appears (the worker skips recent copies).
  useEffect(() => {
    if (!enabled || !("serviceWorker" in navigator)) return;
    const timer = window.setTimeout(() => {
      navigator.serviceWorker.ready.then((registration) => registration.active?.postMessage({ type: "save", path: pathname }));
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
