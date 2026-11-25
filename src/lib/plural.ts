import { fill } from "./format";

/** CLDR plural categories. Arabic uses all six; English uses "one" and "other". */
export type PluralForms = Record<"zero" | "one" | "two" | "few" | "many" | "other", string>;

/** Picks the correct plural form for `count` in `locale`, then fills `{count}`. */
export function plural(locale: string, forms: PluralForms, count: number): string {
  const category = count === 0 ? "zero" : (new Intl.PluralRules(locale).select(count) as keyof PluralForms);
  return fill(forms[category] ?? forms.other, { count });
}
