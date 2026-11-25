/**
 * Stress Check — informal reflection logic.
 *
 * This is NOT a validated instrument and the numbers below are NOT clinical cutoffs.
 * Each answer option has a position (0–3) on its scale, ordered from "less stress-related"
 * to "more stress-related". An answer at position 2 or 3 counts as a "frequent" answer.
 * The summary only counts how many questions had a frequent answer.
 */

export const SCALES = {
  frequency: ["never", "sometimes", "often", "almostAlways"],
  support: ["well", "somewhat", "slightly", "notAtAll"],
  breaks: ["almostAlways", "often", "sometimes", "rarely"],
} as const;

export type ScaleId = keyof typeof SCALES;

export const QUESTIONS = [
  { id: "workload", scale: "frequency" },
  { id: "relax", scale: "frequency" },
  { id: "sleep", scale: "frequency" },
  { id: "concentration", scale: "frequency" },
  { id: "overwhelmed", scale: "frequency" },
  { id: "tension", scale: "frequency" },
  { id: "support", scale: "support" },
  { id: "breaks", scale: "breaks" },
] as const satisfies readonly { id: string; scale: ScaleId }[];

export type QuestionId = (typeof QUESTIONS)[number]["id"];

/** Selected option position (0–3) per question. Kept in memory only. */
export type Answers = Partial<Record<QuestionId, number>>;

export type SummaryId = "low" | "some" | "several";

/** Option positions at or above this count as "often / almost always / similar". */
export const FREQUENT_FROM = 2;

/** Transparent pattern: 0–1 frequent answers → low, 2–4 → some, 5+ → several. */
export const SUMMARY_RULE = { some: 2, several: 5 } as const;

export interface Reflection {
  summary: SummaryId;
  /** Questions answered with a frequent option, in question order. */
  flagged: QuestionId[];
}

export function reflect(answers: Answers): Reflection {
  const flagged = QUESTIONS.filter((q) => (answers[q.id] ?? -1) >= FREQUENT_FROM).map((q) => q.id);
  const summary: SummaryId =
    flagged.length >= SUMMARY_RULE.several ? "several" : flagged.length >= SUMMARY_RULE.some ? "some" : "low";
  return { summary, flagged };
}

export function isComplete(answers: Answers): boolean {
  return QUESTIONS.every((q) => answers[q.id] !== undefined);
}
