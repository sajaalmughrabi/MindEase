import "server-only";
import type { Locale } from "./config";
import type en from "./dictionaries/en.json";

/** English is the source of truth for the dictionary shape. */
export type Dictionary = typeof en;

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en.json").then((m) => m.default),
  // The return-type annotation makes TypeScript fail the build if ar.json is missing a key.
  ar: () => import("./dictionaries/ar.json").then((m): Dictionary => m.default),
};

export async function getDictionary(locale: Locale): Promise<Dictionary> {
  return dictionaries[locale]();
}
