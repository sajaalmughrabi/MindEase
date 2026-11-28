import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, ChevronRight, Clock, ExternalLink, FlaskConical, Lightbulb, MessageCircleHeart, Stethoscope, UserRound } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { localizedHref } from "@/lib/navigation";
import { toCardData } from "@/lib/library-cards";
import { ARTICLE_SLUGS, getLocalizedArticle, isArticleSlug, librarySources } from "@/content/library";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/media/Photo";
import { categoryPhotos } from "@/content/media";
import { ArticleCard } from "@/components/library/ArticleCard";
import { categoryIcons } from "@/components/library/categoryIcons";
import { SupportLinks, UrgentAndDisclaimer } from "@/components/library/SupportPanel";

/**
 * All valid articles are prerendered via generateStaticParams. Unknown slugs must return a real
 * 404, so this page awaits params without a loading boundary (a boundary would commit a 200
 * status before notFound() runs). Allowed to block on navigation for that reason.
 */
export const instant = false;

export function generateStaticParams() {
  return ARTICLE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/calm-hub/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isArticleSlug(slug)) return {};
  const { content } = getLocalizedArticle(locale, slug);
  return {
    title: content.title,
    description: content.summary,
    alternates: { languages: { en: `/en/calm-hub/${slug}`, ar: `/ar/calm-hub/${slug}` } },
  };
}

export default async function ArticlePage({ params }: PageProps<"/[locale]/calm-hub/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !isArticleSlug(slug)) notFound();
  const { calmHub: t } = await getDictionary(locale);
  const article = getLocalizedArticle(locale, slug);
  const c = article.content;
  const href = (path: string) => localizedHref(locale, path);
  const libraryHref = href("/calm-hub");
  const CategoryIcon = categoryIcons[article.category];
  const related = article.related.map((s) => toCardData(locale, t, getLocalizedArticle(locale, s)));

  const sections = [
    { id: "understanding", label: t.article.understanding, icon: BookOpen },
    { id: "evidence", label: t.article.evidence, icon: FlaskConical },
    { id: "strategies", label: t.article.strategies, icon: Lightbulb },
    { id: "example", label: t.article.example, icon: UserRound },
    { id: "help", label: t.article.help, icon: Stethoscope },
    { id: "sources", label: t.article.sources, icon: MessageCircleHeart },
  ];
  const sectionHeading = (id: string) => sections.find((s) => s.id === id)!;

  return (
    <>
      <Container className="pt-10 sm:pt-14">
        <nav aria-label={t.article.breadcrumb}>
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-teal/80">
            <li>
              <Link href={libraryHref} className="font-medium underline decoration-sage/60 underline-offset-4 hover:text-teal">
                {t.article.library}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-4 rtl:-scale-x-100" />
            </li>
            <li>{t.categories[article.category]}</li>
            <li aria-hidden="true">
              <ChevronRight className="size-4 rtl:-scale-x-100" />
            </li>
            <li aria-current="page" className="font-medium text-teal">
              {c.title}
            </li>
          </ol>
        </nav>
      </Container>

      <Container className="grid gap-10 pb-16 pt-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
        <article aria-labelledby="article-title" className="min-w-0">
          <header>
            <div className="relative mb-6 aspect-[16/8] overflow-hidden rounded-[1.75rem] bg-mint shadow-soft sm:aspect-[16/7]">
              <Photo
                id={categoryPhotos[article.category]}
                locale={locale}
                sizes="(min-width: 1152px) 760px, 100vw"
                priority
                className="animate-fade-in"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-deep/30 to-transparent" />
            </div>
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 font-semibold text-teal">
                <CategoryIcon aria-hidden="true" className="size-4" />
                {t.categories[article.category]}
              </span>
              <span className="inline-flex items-center gap-1 text-teal/80">
                <Clock aria-hidden="true" className="size-4" />
                {fill(t.card.minutes, { minutes: article.readingMinutes })}
              </span>
            </div>
            <h1
              id="article-title"
              className="mt-5 text-3xl font-semibold leading-tight text-teal sm:text-4xl ltr:tracking-tight rtl:leading-snug"
            >
              {c.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-teal/80 sm:text-xl sm:leading-relaxed">{c.intro}</p>
          </header>

          <div className="mt-12 space-y-12 text-[1.0625rem] leading-relaxed text-teal/85">
            <section id="understanding" aria-labelledby="understanding-title">
              <SectionTitle {...sectionHeading("understanding")} />
              <div className="mt-4 space-y-4">
                {c.explanation.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            <section id="evidence" aria-labelledby="evidence-title">
              <SectionTitle {...sectionHeading("evidence")} />
              <p className="mt-3 text-sm text-teal/80">{t.article.evidenceNote}</p>
              <ul className="mt-5 space-y-4">
                {c.evidence.map((item) => {
                  const source = librarySources[item.source];
                  return (
                    <li key={item.text} className="rounded-2xl border-s-4 border-sage bg-white/70 p-5">
                      <p>{item.text}</p>
                      <p className="mt-3 flex flex-wrap items-center gap-2 text-sm">
                        <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-teal">
                          {t.article.kinds[source.kind]}
                        </span>
                        <a
                          href={`#source-${item.source}`}
                          className="inline-flex min-h-6 items-center font-medium text-teal/80 underline decoration-sage/60 underline-offset-4 hover:text-teal"
                        >
                          <span lang="en" dir="ltr">
                            {source.short}
                          </span>
                        </a>
                      </p>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section id="strategies" aria-labelledby="strategies-title">
              <SectionTitle {...sectionHeading("strategies")} />
              <p className="mt-3 text-sm text-teal/80">{t.article.strategiesNote}</p>
              <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                {c.strategies.map((s, i) => (
                  <li key={s.title} className="flex gap-4 rounded-2xl bg-mint/60 p-5">
                    <span
                      aria-hidden="true"
                      className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-teal"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-teal">{s.title}</h3>
                      <p className="mt-1 text-[0.95rem] text-teal/80">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section id="example" aria-labelledby="example-title">
              <SectionTitle {...sectionHeading("example")} />
              <figure className="mt-5 rounded-3xl border border-sage/30 bg-white/70 p-6">
                <p>{c.example}</p>
                <figcaption className="mt-3 text-sm italic text-teal/80">{t.article.exampleNote}</figcaption>
              </figure>
            </section>

            <section id="help" aria-labelledby="help-title">
              <SectionTitle {...sectionHeading("help")} />
              <div className="mt-4 space-y-3 rounded-2xl border border-teal/20 bg-cream p-5">
                {c.whenToSeekHelp.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>

            <section id="sources" aria-labelledby="sources-title">
              <SectionTitle {...sectionHeading("sources")} />
              <ul className="mt-5 space-y-3">
                {article.sources.map((id) => {
                  const s = librarySources[id];
                  return (
                    <li key={id} id={`source-${id}`} className="rounded-2xl border border-sage/25 bg-white/60 p-4 text-[0.95rem]">
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-semibold text-teal">{t.article.kinds[s.kind]}</span>
                        {s.zuj && (
                          <span className="rounded-full bg-teal px-2.5 py-0.5 text-xs font-semibold text-cream">{t.article.zujBadge}</span>
                        )}
                      </div>
                      <p className="mt-2 text-teal/80" lang="en" dir="ltr">
                        {s.citation}
                      </p>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex min-h-6 items-center gap-1.5 break-all text-sm font-medium text-teal underline decoration-sage/60 underline-offset-4 hover:decoration-teal"
                      >
                        <span dir="ltr">{s.url}</span>
                        <ExternalLink aria-hidden="true" className="size-3.5 shrink-0" />
                        <span className="sr-only">{t.article.opensInNewTab}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </article>

        {/* Side navigation */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <nav aria-labelledby="toc-title" className="rounded-3xl border border-sage/25 bg-white/60 p-5">
            <h2 id="toc-title" className="text-sm font-semibold text-teal">
              {t.article.onThisPage}
            </h2>
            <ul className="mt-3 space-y-1">
              {sections.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="block rounded-lg px-3 py-1.5 text-sm text-teal/80 hover:bg-mint hover:text-teal">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <Link
            href={libraryHref}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-teal/20 bg-white/70 px-5 py-2.5 text-sm font-semibold text-teal hover:bg-mint"
          >
            <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            {t.article.backToLibrary}
          </Link>
        </aside>
      </Container>

      <Container className="space-y-14 pb-20 sm:pb-28">
        <section aria-labelledby="related-title">
          <h2 id="related-title" className="text-xl font-semibold text-teal">
            {t.article.related}
          </h2>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <ArticleCard article={r} readLabel={t.card.read} headingLevel="h3" />
              </li>
            ))}
          </ul>
        </section>
        <SupportLinks t={t} hrefs={{ sos: href("/sos"), stressCheck: href("/stress-check"), referral: href("/referral") }} />
        <UrgentAndDisclaimer t={t} sosHref={href("/sos")} />
        <Link
          href={libraryHref}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-cream hover:bg-teal-deep"
        >
          <ArrowLeft aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          {t.article.backToLibrary}
        </Link>
      </Container>
    </>
  );
}

function SectionTitle({ id, label, icon: Icon }: { id: string; label: string; icon: typeof BookOpen }) {
  // `id` is the section id; the heading gets "<id>-title" for aria-labelledby.
  return (
    <h2 id={`${id}-title`} className="flex items-center gap-3 text-2xl font-semibold text-teal">
      <span className="inline-flex size-9 items-center justify-center rounded-xl bg-mint">
        <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
      </span>
      {label}
    </h2>
  );
}
