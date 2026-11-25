import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export type NavKey = keyof Dictionary["nav"];

export interface NavItem {
  key: NavKey;
  /** Path relative to the locale prefix ("" = locale home). */
  path: string;
}

export const navItems: NavItem[] = [
  { key: "home", path: "" },
  { key: "sos", path: "/sos" },
  { key: "stressCheck", path: "/stress-check" },
  { key: "calmHub", path: "/calm-hub" },
  { key: "referral", path: "/referral" },
  { key: "about", path: "/about" },
];

export function localizedHref(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}
