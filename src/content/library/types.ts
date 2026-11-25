export const CATEGORY_IDS = [
  "academic",
  "sleep",
  "stress",
  "emotions",
  "selfCare",
  "social",
  "stigma",
  "help",
] as const;

export type CategoryId = (typeof CATEGORY_IDS)[number];

export const ARTICLE_SLUGS = [
  "exam-anxiety",
  "sleep-and-routines",
  "everyday-stress",
  "emotional-awareness",
  "self-care-habits",
  "social-support",
  "mental-health-stigma",
  "when-to-seek-help",
] as const;

export type ArticleSlug = (typeof ARTICLE_SLUGS)[number];

export type LibrarySourceId =
  | "zujCoping"
  | "zujSleep"
  | "zujPmr"
  | "zujActivity"
  | "whoStress"
  | "whoAnxiety"
  | "whoMentalHealth"
  | "whoDwm";

/** research = peer-reviewed study; guidance = WHO educational/technical material; activity = university news item. */
export type SourceKind = "research" | "guidance" | "activity";

export interface LibrarySource {
  /** Short in-text label, e.g. "Yehia et al., 2016". */
  short: string;
  /** Full reference in its original language. */
  citation: string;
  url: string;
  kind: SourceKind;
  /** True when the source comes from, or has an author at, Al-Zaytoonah University of Jordan. */
  zuj: boolean;
}

/** Language-neutral article metadata. */
export interface ArticleMeta {
  slug: ArticleSlug;
  category: CategoryId;
  sources: LibrarySourceId[];
  related: ArticleSlug[];
}

/** Localized article text. Every locale must provide every field for every article. */
export interface ArticleContent {
  title: string;
  summary: string;
  /** Extra search terms (synonyms, related words). */
  keywords: string[];
  intro: string;
  /** "Understanding the topic" paragraphs — general educational explanation. */
  explanation: string[];
  /** Specific findings or statements attributed to a named source. */
  evidence: { text: string; source: LibrarySourceId }[];
  /** General educational suggestions (not research findings). */
  strategies: { title: string; text: string }[];
  /** A fictional, illustrative scenario. */
  example: string;
  whenToSeekHelp: string[];
}
