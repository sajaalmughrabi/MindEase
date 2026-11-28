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

/** Sections in the mobile tab bar, in display order (SOS sits in the middle, within thumb reach). */
export const tabItems: { key: "home" | "calmHub" | "sos" | "stressCheck" | "referral"; path: string }[] = [
  { key: "home", path: "" },
  { key: "calmHub", path: "/calm-hub" },
  { key: "sos", path: "/sos" },
  { key: "stressCheck", path: "/stress-check" },
  { key: "referral", path: "/referral" },
];

export function localizedHref(locale: Locale, path: string): string {
  return `/${locale}${path}`;
}
