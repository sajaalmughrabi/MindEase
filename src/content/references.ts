/**
 * Consolidated bibliography for the About & References page (APA 7 style).
 *
 * URLs are taken from the source files each section actually uses, so this list cannot
 * drift from what the site cites:
 *   - SOS Relief / Stress Check → src/content/sources.ts
 *   - Calm & Culture Hub        → src/content/library/sources.ts (+ articles.ts)
 *   - Safe Referral             → src/content/referral.ts
 * `usedIn` and `citedInArticles` are derived from those files, not typed by hand.
 *
 * Bibliographic rule: only include authors, dates, volumes, pages, and DOIs that were seen
 * on the source itself or its official index record. Use "n.d." when no date is published.
 */
import { articles } from "./library/articles";
import { librarySources } from "./library/sources";
import type { ArticleSlug, LibrarySourceId } from "./library/types";
import { referralSources, type ReferralSourceId } from "./referral";
import { sosSources, stressSources } from "./sources";

export const ACCESSED_ON = "2026-11-24";

export type ReferenceKind = "research" | "guidance" | "government" | "university";
export type SitePage = "sos" | "stressCheck" | "calmHub" | "referral";

/** A citation broken into APA parts so the italic parts can be styled. */
export interface ApaParts {
  authors: string;
  /** "2016", "2026, August 22", or "n.d." */
  date: string;
  /** Article or page title (plain for journal articles; italic for standalone works). */
  title: string;
  titleItalic: boolean;
  /** Original-language title is Arabic: show it RTL, followed by the bracketed English translation. */
  titleLang?: "ar";
  /** APA bracketed description or translation, e.g. "[Fact sheet]". */
  bracket?: string;
  /** Journal name (italic) with volume (italic) and issue/pages (plain). */
  journal?: { name: string; volume?: string; issue?: string; pages?: string };
  /** Publisher / site name when different from the author. */
  publisher?: string;
  doi?: string;
  url: string;
  /** Web pages whose content can change get a retrieval date. */
  retrieved: boolean;
}

export interface Reference {
  id: string;
  kind: ReferenceKind;
  apa: ApaParts;
  /** Peer review confirmed from the index record or journal. */
  peerReviewed?: boolean;
  /** From Al-Zaytoonah University of Jordan, or with an Al-Zaytoonah-affiliated author. */
  zuj?: boolean;
  /** Key into the dictionary's references.notes for a verification note, if any. */
  noteKey?: "emro" | "zujSleep" | "toqan" | "pfa" | "mohNews" | "zujPages";
  usedIn: SitePage[];
  citedInArticles: ArticleSlug[];
}

/* ---------- URLs from the files the pages actually use ---------- */

const lib = (id: LibrarySourceId) => librarySources[id].url;
const ref = (id: ReferralSourceId) => referralSources.find((s) => s.id === id)!.url;
const sos = (id: (typeof sosSources)[number]["id"]) => sosSources.find((s) => s.id === id)!.url;

function pagesUsing(url: string): SitePage[] {
  const pages: SitePage[] = [];
  if (sosSources.some((s) => s.url === url)) pages.push("sos");
  if (stressSources.some((s) => s.url === url)) pages.push("stressCheck");
  if (Object.values(librarySources).some((s) => s.url === url)) pages.push("calmHub");
  if (referralSources.some((s) => s.url === url)) pages.push("referral");
  return pages;
}

function articlesCiting(url: string): ArticleSlug[] {
  const ids = (Object.keys(librarySources) as LibrarySourceId[]).filter((id) => librarySources[id].url === url);
  return articles.filter((a) => a.sources.some((s) => ids.includes(s))).map((a) => a.slug);
}

type RefInput = Omit<Reference, "usedIn" | "citedInArticles">;

function withUsage(r: RefInput): Reference {
  return { ...r, usedIn: pagesUsing(r.apa.url), citedInArticles: articlesCiting(r.apa.url) };
}

/* ---------- Bibliography ---------- */

const entries: RefInput[] = [
  // Research studies
  {
    id: "yehia2016",
    kind: "research",
    peerReviewed: true,
    zuj: true,
    apa: {
      authors: "Yehia, D. B. M., Jacoub, S. M., & Eser, S. M.",
      date: "2016",
      title: "Predictors of coping strategies among nursing college students at AL-Zaytoonah University of Jordan",
      titleItalic: false,
      journal: { name: "Journal of Education and Practice", volume: "7", issue: "15", pages: "149–154" },
      url: lib("zujCoping"),
      retrieved: false,
    },
  },
  {
    id: "suleiman2013",
    kind: "research",
    zuj: true,
    noteKey: "zujSleep",
    apa: {
      authors: "Suleiman, K., Yates, B., Jassem, H., Alghabeesh, S., Abu-Shahroor, L., & Ali, R.",
      date: "2013",
      title: "Sleep disturbances among Alzaytoonah University students in Jordan",
      titleItalic: false,
      journal: { name: "Journal of Natural Sciences Research", volume: "3", issue: "12", pages: "39–46" },
      url: lib("zujSleep"),
      retrieved: false,
    },
  },
  {
    id: "toqan2022",
    kind: "research",
    peerReviewed: true,
    zuj: true,
    noteKey: "toqan",
    apa: {
      authors: "Toqan, D., Malak, M. Z., Ayed, A., Fashafsheh, I., Salameh, B., Sarhan, A. L., Azizeh, S., & Batran, A.",
      date: "2022",
      title:
        "Effect of progressive muscle relaxation exercise on anxiety among male nursing students undergoing maternity clinical training",
      titleItalic: false,
      journal: { name: "SAGE Open Nursing", volume: "8", pages: "23779608221136644" },
      doi: "https://doi.org/10.1177/23779608221136644",
      url: lib("zujPmr"),
      retrieved: false,
    },
  },

  // International guidance (WHO)
  {
    id: "whoPfa2011",
    kind: "guidance",
    noteKey: "pfa",
    apa: {
      authors: "World Health Organization, War Trauma Foundation, & World Vision International",
      date: "2011",
      title: "Psychological first aid: Guide for field workers",
      titleItalic: true,
      url: sos("whoPfa"),
      retrieved: false,
    },
  },
  {
    id: "whoDwm2020",
    kind: "guidance",
    apa: {
      authors: "World Health Organization",
      date: "2020",
      title: "Doing what matters in times of stress: An illustrated guide",
      titleItalic: true,
      url: lib("whoDwm"),
      retrieved: false,
    },
  },
  {
    id: "whoStress2026",
    kind: "guidance",
    apa: {
      authors: "World Health Organization",
      date: "2026, March 30",
      title: "Stress",
      titleItalic: true,
      bracket: "[Questions and answers]",
      url: lib("whoStress"),
      retrieved: true,
    },
  },
  {
    id: "whoAnxiety2026",
    kind: "guidance",
    apa: {
      authors: "World Health Organization",
      date: "2026, September 15",
      title: "Anxiety disorders",
      titleItalic: true,
      bracket: "[Fact sheet]",
      url: lib("whoAnxiety"),
      retrieved: true,
    },
  },
  {
    id: "whoMentalHealth2026",
    kind: "guidance",
    apa: {
      authors: "World Health Organization",
      date: "2026, September 11",
      title: "Mental health",
      titleItalic: true,
      bracket: "[Fact sheet]",
      url: lib("whoMentalHealth"),
      retrieved: true,
    },
  },
  {
    id: "whoNcmh",
    kind: "guidance",
    apa: {
      authors: "World Health Organization",
      date: "n.d.",
      title:
        "Upgrading the care environment and safeguarding human rights through enhancing the efficiency of the National Center for Mental Health in Jordan",
      titleItalic: true,
      bracket: "[Country story]",
      url: ref("whoNcmh"),
      retrieved: true,
    },
  },
  {
    id: "emro",
    kind: "guidance",
    noteKey: "emro",
    apa: {
      authors: "World Health Organization Regional Office for the Eastern Mediterranean",
      date: "n.d.",
      title: "Mental health and psychosocial support platform – Dealing with stress",
      titleItalic: true,
      url: sos("emro"),
      retrieved: true,
    },
  },

  // Jordanian government and healthcare sources
  {
    id: "psd",
    kind: "government",
    apa: {
      authors: "Public Security Directorate",
      date: "n.d.",
      title: "هواتف ضرورية",
      titleLang: "ar",
      titleItalic: true,
      bracket: "[Essential phone numbers]",
      url: ref("psdPhones"),
      retrieved: true,
    },
  },
  {
    id: "mohHome",
    kind: "government",
    apa: {
      authors: "Ministry of Health",
      date: "n.d.",
      title: "الصفحة الرئيسية",
      titleLang: "ar",
      titleItalic: true,
      bracket: "[Homepage]",
      url: ref("mohHome"),
      retrieved: true,
    },
  },
  {
    id: "mohNews2026",
    kind: "government",
    noteKey: "mohNews",
    apa: {
      authors: "Ministry of Health",
      date: "2026, August 22",
      title: "البدور: نقل عيادات عمان النفسية الاستشارية وإيجاد مكان جديد ملائم…",
      titleLang: "ar",
      titleItalic: true,
      bracket: "[Al-Badour: Relocating the Amman Psychiatric Consultation Clinics and finding a suitable new location]",
      url: ref("mohNcmhNews"),
      retrieved: true,
    },
  },

  // University pages and activities
  {
    id: "zujActivity",
    kind: "university",
    zuj: true,
    noteKey: "zujPages",
    apa: {
      authors: "Al-Zaytoonah University of Jordan, Faculty of Nursing",
      date: "n.d.",
      title: "Faculty of Nursing organizes interactive activity to promote students’ mental health awareness",
      titleItalic: true,
      bracket: "[Faculty news]",
      url: lib("zujActivity"),
      retrieved: true,
    },
  },
  {
    id: "zujDepartments",
    kind: "university",
    zuj: true,
    noteKey: "zujPages",
    apa: {
      authors: "Al-Zaytoonah University of Jordan, Deanship of Student Affairs",
      date: "n.d.",
      title: "دوائر العمادة",
      titleLang: "ar",
      titleItalic: true,
      bracket: "[Deanship departments]",
      url: ref("zujDepartments"),
      retrieved: true,
    },
  },
  {
    id: "zujContact",
    kind: "university",
    zuj: true,
    noteKey: "zujPages",
    apa: {
      authors: "Al-Zaytoonah University of Jordan, Deanship of Student Affairs",
      date: "n.d.",
      title: "اتصل بنا",
      titleLang: "ar",
      titleItalic: true,
      bracket: "[Contact us]",
      url: ref("zujContact"),
      retrieved: true,
    },
  },
];

export const references: Reference[] = entries.map(withUsage);

export const KIND_ORDER: ReferenceKind[] = ["research", "guidance", "government", "university"];
