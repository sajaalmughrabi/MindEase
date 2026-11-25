import type { Dictionary } from "@/i18n/dictionaries";

export interface Source<Id extends string = string> {
  id: Id;
  /** Official title as published (kept in its original language). */
  title: string;
  url: string;
  lang: "en" | "ar";
}

/*
 * Source titles and URLs, checked on 2026-11-24.
 * Translated publisher names and descriptions live in the dictionaries under <page>.sources.items.
 */

const zuj = {
  title: "Faculty of Nursing Organizes Interactive Activity to Promote Students’ Mental Health Awareness",
  url: "https://www.zuj.edu.jo/FAC/Activities.aspx?ID=205",
  lang: "en",
} as const;

/** SOS Relief page. The WHO EMRO page returned HTTP 502 when checked; its title comes from the search index. */
export const sosSources: Source<keyof Dictionary["sos"]["sources"]["items"]>[] = [
  { id: "zuj", ...zuj },
  {
    id: "whoPfa",
    title: "Psychological first aid: Guide for field workers",
    url: "https://www.who.int/publications/i/item/9789241548205",
    lang: "en",
  },
  {
    id: "emro",
    title: "Mental health and psychosocial support platform – Dealing with stress",
    url: "https://www.emro.who.int/mhps/dealing_with_stress.html",
    lang: "en",
  },
];

/** Stress Check page. General guidance only — none of these validate the MindEase questionnaire. */
export const stressSources: Source<keyof Dictionary["stress"]["sources"]["items"]>[] = [
  {
    id: "whoDwm",
    title: "Doing what matters in times of stress: an illustrated guide",
    url: "https://iris.who.int/handle/10665/331901",
    lang: "en",
  },
  { id: "zuj", ...zuj },
];
