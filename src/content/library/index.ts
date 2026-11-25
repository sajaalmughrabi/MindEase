import type { Locale } from "@/i18n/config";
import { ar } from "./ar";
import { articles, getArticleMeta } from "./articles";
import { en } from "./en";
import type { ArticleContent, ArticleMeta, ArticleSlug } from "./types";

export * from "./types";
export { articles, getArticleMeta, isArticleSlug } from "./articles";
export { librarySources } from "./sources";

const content: Record<Locale, Record<ArticleSlug, ArticleContent>> = { en, ar };

export interface LocalizedArticle extends ArticleMeta {
  content: ArticleContent;
  readingMinutes: number;
}

/** Approximate reading time from the article's own word count (~200 words per minute). */
function readingMinutes(c: ArticleContent): number {
  const text = [
    c.intro,
    ...c.explanation,
    ...c.evidence.map((e) => e.text),
    ...c.strategies.flatMap((s) => [s.title, s.text]),
    c.example,
    ...c.whenToSeekHelp,
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function getLocalizedArticle(locale: Locale, slug: ArticleSlug): LocalizedArticle {
  const meta = getArticleMeta(slug)!;
  const c = content[locale][slug];
  return { ...meta, content: c, readingMinutes: readingMinutes(c) };
}

export function getLocalizedArticles(locale: Locale): LocalizedArticle[] {
  return articles.map((a) => getLocalizedArticle(locale, a.slug));
}
