import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { LocalizedArticle } from "@/content/library";
import type { BrowserArticle } from "@/components/library/LibraryBrowser";
import { categoryPhotos, photos } from "@/content/media";
import { fill } from "./format";
import { localizedHref } from "./navigation";

/** Builds the serializable card data passed to library components. */
export function toCardData(locale: Locale, t: Dictionary["calmHub"], a: LocalizedArticle): BrowserArticle {
  return {
    slug: a.slug,
    href: localizedHref(locale, `/calm-hub/${a.slug}`),
    category: a.category,
    categoryLabel: t.categories[a.category],
    title: a.content.title,
    summary: a.content.summary,
    keywords: a.content.keywords,
    minutesLabel: fill(t.card.minutes, { minutes: a.readingMinutes }),
    image: photos[categoryPhotos[a.category]].image,
  };
}
