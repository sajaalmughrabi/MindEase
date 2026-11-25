import { notFound } from "next/navigation";

/**
 * Catch-all for unknown paths under a locale (e.g. /en/does-not-exist), so they render the
 * localized [locale]/not-found.tsx inside the site layout instead of Next.js's bare default 404.
 */
export default function UnknownRoute() {
  notFound();
}
