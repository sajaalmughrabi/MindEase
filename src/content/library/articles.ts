import type { ArticleMeta, ArticleSlug } from "./types";

/** Language-neutral article metadata, in library display order (one article per category). */
export const articles: ArticleMeta[] = [
  {
    slug: "exam-anxiety",
    category: "academic",
    sources: ["zujCoping", "zujPmr", "whoAnxiety"],
    related: ["everyday-stress", "sleep-and-routines", "self-care-habits"],
  },
  {
    slug: "sleep-and-routines",
    category: "sleep",
    sources: ["zujSleep", "whoStress"],
    related: ["self-care-habits", "exam-anxiety", "everyday-stress"],
  },
  {
    slug: "everyday-stress",
    category: "stress",
    sources: ["whoStress", "whoDwm", "zujCoping"],
    related: ["exam-anxiety", "emotional-awareness", "social-support"],
  },
  {
    slug: "emotional-awareness",
    category: "emotions",
    sources: ["zujActivity", "whoDwm"],
    related: ["everyday-stress", "social-support", "when-to-seek-help"],
  },
  {
    slug: "self-care-habits",
    category: "selfCare",
    sources: ["whoStress", "whoAnxiety", "zujPmr"],
    related: ["sleep-and-routines", "everyday-stress", "emotional-awareness"],
  },
  {
    slug: "social-support",
    category: "social",
    sources: ["whoMentalHealth", "whoStress"],
    related: ["emotional-awareness", "mental-health-stigma", "when-to-seek-help"],
  },
  {
    slug: "mental-health-stigma",
    category: "stigma",
    sources: ["whoMentalHealth", "whoAnxiety"],
    related: ["when-to-seek-help", "social-support", "emotional-awareness"],
  },
  {
    slug: "when-to-seek-help",
    category: "help",
    sources: ["whoAnxiety", "whoStress", "whoMentalHealth", "zujCoping"],
    related: ["mental-health-stigma", "exam-anxiety", "social-support"],
  },
];

export function getArticleMeta(slug: string): ArticleMeta | undefined {
  return articles.find((a) => a.slug === slug);
}

export function isArticleSlug(slug: string): slug is ArticleSlug {
  return articles.some((a) => a.slug === slug);
}
