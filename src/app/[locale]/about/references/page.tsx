import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, GraduationCap, Info, StickyNote } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { localizedHref, navItems } from "@/lib/navigation";
import { KIND_ORDER, references, type SitePage } from "@/content/references";
import { getLocalizedArticle } from "@/content/library";
import { Container } from "@/components/ui/Container";
import { MediaCredits } from "@/components/media/MediaCredits";
import { ApaCitation } from "@/components/references/ApaCitation";

export async function generateMetadata({ params }: PageProps<"/[locale]/about/references">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { references: t } = await getDictionary(locale);
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: { languages: { en: "/en/about/references", ar: "/ar/about/references" } },
  };
}

/** APA lists are alphabetical by first author, then by date. */
const byAuthorThenDate = (a: (typeof references)[number], b: (typeof references)[number]) =>
  a.apa.authors.localeCompare(b.apa.authors, "en") || a.apa.date.localeCompare(b.apa.date, "en");

export default async function ReferencesPage({ params }: PageProps<"/[locale]/about/references">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.references;
  const href = (path: string) => localizedHref(locale, path);

  const pageLinks: Record<SitePage, { label: string; href: string }> = {
    sos: { label: dict.nav.sos, href: href(navItems.find((n) => n.key === "sos")!.path) },
    stressCheck: { label: dict.nav.stressCheck, href: href(navItems.find((n) => n.key === "stressCheck")!.path) },
    calmHub: { label: dict.nav.calmHub, href: href(navItems.find((n) => n.key === "calmHub")!.path) },
    referral: { label: dict.nav.referral, href: href(navItems.find((n) => n.key === "referral")!.path) },
  };

  const chipLink =
    "inline-flex items-center rounded-full border border-sage/40 bg-white/70 px-3 py-1 text-xs font-medium text-teal transition-colors hover:border-sage hover:bg-mint";

  return (
    <>
      <Container className="py-14 sm:py-20">
        <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{t.intro.eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight text-teal sm:text-5xl ltr:tracking-tight">{t.intro.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-teal/80">{t.intro.description}</p>
        <p className="mt-3 max-w-3xl leading-relaxed text-teal/80">{t.intro.style}</p>
        <p className="mt-5 inline-flex max-w-3xl items-start gap-2.5 rounded-2xl bg-mint px-4 py-3 text-sm font-medium text-teal">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
          {t.intro.stressCheckNote}
        </p>

        <nav aria-label={t.labels.jump} className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {KIND_ORDER.map((kind) => (
              <li key={kind}>
                <a
                  href={`#${kind}`}
                  className="inline-flex rounded-full border border-sage/40 bg-white/60 px-4 py-2 text-sm font-medium text-teal/80 transition-colors hover:border-sage hover:bg-mint hover:text-teal"
                >
                  {t.groups[kind].title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="mt-4 text-sm text-teal/80">{fill(t.intro.count, { count: references.length })}</p>
      </Container>

      <Container className="space-y-14 pb-20 sm:pb-28">
        {KIND_ORDER.map((kind) => {
          const group = references.filter((r) => r.kind === kind).sort(byAuthorThenDate);
          return (
            <section key={kind} id={kind} aria-labelledby={`${kind}-title`}>
              <h2 id={`${kind}-title`} className="text-2xl font-semibold text-teal sm:text-3xl ltr:tracking-tight">
                {t.groups[kind].title}
              </h2>
              <p className="mt-1.5 text-teal/80">{t.groups[kind].description}</p>

              <ol className="mt-6 space-y-4">
                {group.map((r) => (
                  <li key={r.id} id={`ref-${r.id}`} className="rounded-2xl border border-sage/30 bg-white/70 p-5 sm:p-6">
                    {(r.peerReviewed || r.zuj) && (
                      <div className="mb-3 flex flex-wrap gap-2">
                        {r.peerReviewed && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-teal">
                            <BadgeCheck aria-hidden="true" className="size-3.5" />
                            {t.labels.peerReviewed}
                          </span>
                        )}
                        {r.zuj && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal px-2.5 py-0.5 text-xs font-semibold text-cream">
                            <GraduationCap aria-hidden="true" className="size-3.5" />
                            {t.labels.zuj}
                          </span>
                        )}
                      </div>
                    )}

                    <ApaCitation apa={r.apa} />
                    <span className="sr-only">{t.labels.opensInNewTab}</span>

                    {r.noteKey && (
                      <p className="mt-3 flex items-start gap-2 rounded-xl bg-cream px-3 py-2.5 text-sm leading-relaxed text-teal/80">
                        <StickyNote aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage" />
                        <span>
                          <span className="font-semibold">{t.labels.note}: </span>
                          {t.notes[r.noteKey]}
                        </span>
                      </p>
                    )}

                    <dl className="mt-4 space-y-2 text-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <dt className="font-medium text-teal/80">{t.labels.usedIn}:</dt>
                        {r.usedIn.map((p) => (
                          <dd key={p}>
                            <Link href={pageLinks[p].href} className={chipLink}>
                              {pageLinks[p].label}
                            </Link>
                          </dd>
                        ))}
                      </div>
                      {r.citedInArticles.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2">
                          <dt className="font-medium text-teal/80">{t.labels.citedIn}:</dt>
                          {r.citedInArticles.map((slug) => (
                            <dd key={slug}>
                              <Link href={href(`/calm-hub/${slug}`)} className={chipLink}>
                                {getLocalizedArticle(locale, slug).content.title}
                              </Link>
                            </dd>
                          ))}
                        </div>
                      )}
                    </dl>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}

        <MediaCredits t={dict.media} />

        <Link
          href={href("/about")}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-cream hover:bg-teal-deep"
        >
          <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          {t.labels.backToAbout}
        </Link>
      </Container>
    </>
  );
}
