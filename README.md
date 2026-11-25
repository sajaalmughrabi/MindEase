# MindEase

**Your Mental Health Matters. · صحتك النفسية تستحق الاهتمام.**

A bilingual (Arabic RTL / English LTR) digital psychological first aid and mental wellness website for university students. MindEase is an educational resource: it does not diagnose, treat, or replace professional care.

> **Status:** release candidate, not yet deployed. See “Before deployment” below.

## Sections

| Route | Description |
| --- | --- |
| `/[locale]` | Homepage |
| `/[locale]/sos` | SOS Relief: guided breathing, 5-4-3-2-1 grounding, emotional check-in, urgent-help guidance |
| `/[locale]/stress-check` | Stress Check: 8-question, non-validated self-reflection with informal summaries |
| `/[locale]/calm-hub` | Calm & Culture Hub: searchable library of 8 sourced articles |
| `/[locale]/calm-hub/[slug]` | Individual articles |
| `/[locale]/referral` | Safe Referral: support services in Jordan verified on official pages |
| `/[locale]/about` | About MindEase |
| `/[locale]/about/references` | Consolidated references (APA 7) |
| `/[locale]/privacy` | Privacy Policy |

`[locale]` is `en` or `ar`. Visiting `/` redirects to the saved or browser-preferred language.

## Tech stack

- Next.js 16 (App Router, Turbopack, Cache Components, Partial Prefetching), React 19, TypeScript (strict)
- Tailwind CSS v4, Lucide React icons
- Fonts: Inter and IBM Plex Sans Arabic via `next/font` (self-hosted at build time)
- No database, no API routes, no analytics, no third-party scripts

## Requirements

- Node.js 20.9+ (developed on Node 24)
- npm 10+

## Run locally

```powershell
npm install
```

```powershell
npm run dev
```

Open http://localhost:3000.

## Production build

```powershell
npm run build
```

```powershell
npm run start
```

## Quality checks

```powershell
npm run lint
```

```powershell
npx tsc --noEmit
```

## Project structure

```
src/
├── app/[locale]/            # All routes (layout sets lang/dir), not-found, error, catch-all 404
├── components/              # brand, layout, ui, home, sos, stress, library, referral, references
├── content/                 # Structured content and sources (library articles, referral directory, references)
├── i18n/                    # Locale config, dictionaries (en.json / ar.json), error messages
├── lib/                     # Helpers (format, plural, search, navigation, stress-check logic)
└── proxy.ts                 # Locale redirect and 404 for unknown article slugs
```

## Internationalization

- All UI text lives in `src/i18n/dictionaries/en.json` and `ar.json`. The Arabic dictionary is type-checked against the English one, so a missing key fails `tsc`/`build`.
- Article text lives in `src/content/library/en.ts` and `ar.ts`, typed as `Record<ArticleSlug, ArticleContent>`; a missing article or field also fails the build.
- Use logical Tailwind utilities (`ms-*`, `ps-*`, `start-*`, `text-start`) so layouts mirror in RTL.

## Privacy

- One first-party cookie, `NEXT_LOCALE` ("en"/"ar"), set only when the language switcher is used.
- No localStorage, sessionStorage, IndexedDB, analytics, or tracking. Stress Check and SOS answers stay in page memory.
- The Privacy Policy (`/privacy`) describes this; update it and its `LAST_UPDATED` date whenever data handling changes.

## Content maintenance

- Referral contacts: `src/content/referral.ts` (`VERIFIED_ON`). Re-verify on the official pages periodically.
- References: `src/content/references.ts` (`ACCESSED_ON`). URLs are derived from the source files each section uses.

## Before deployment

- Choose a hosting provider; add it to the Privacy Policy (section 7) with its log-retention details.
- Designate a privacy contact / responsible organization (Privacy Policy section 14).
- Professional review of clinical/educational content and the Arabic text; legal review of the Privacy Policy.
- Re-verify Safe Referral contacts and the unavailable WHO EMRO source.
- Consider a Content-Security-Policy tested against the hosting setup.
