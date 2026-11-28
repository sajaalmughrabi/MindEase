import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/lib/navigation";
import { fill } from "@/lib/format";
import { toCardData } from "@/lib/library-cards";
import { CATEGORY_IDS, getLocalizedArticle, getLocalizedArticles } from "@/content/library";
import { categoryPhotos, photos, type PhotoId } from "@/content/media";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/media/Photo";
import { Video } from "@/components/media/Video";
import { LibraryBrowser } from "@/components/library/LibraryBrowser";
import { SupportLinks, UrgentAndDisclaimer } from "@/components/library/SupportPanel";

export async function generateMetadata({ params }: PageProps<"/[locale]/calm-hub">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { calmHub } = await getDictionary(locale);
  return {
    title: calmHub.meta.title,
    description: calmHub.meta.description,
    alternates: { languages: { en: "/en/calm-hub", ar: "/ar/calm-hub" } },
  };
}

type QuickKey = "breathing" | "mindfulness" | "stress" | "sleep" | "university" | "support";

/** Quick-calm entry points: two SOS exercises and four library articles. */
const QUICK: { key: QuickKey; path: string; photo: PhotoId }[] = [
  { key: "breathing", path: "/sos#breathing", photo: "cirrusSky" },
  { key: "mindfulness", path: "/sos#grounding", photo: "fernLeaves" },
  { key: "stress", path: "/calm-hub/everyday-stress", photo: "raindropsGlass" },
  { key: "sleep", path: "/calm-hub/sleep-and-routines", photo: "starrySky" },
  { key: "university", path: "/calm-hub/exam-anxiety", photo: "libraryShelves" },
  { key: "support", path: "/calm-hub/social-support", photo: "beachSunset" },
];

const SectionTitle = ({ id, title, description }: { id: string; title: string; description?: string }) => (
  <div className="mb-5">
    <h2 id={id} className="text-2xl font-semibold text-teal sm:text-3xl ltr:tracking-tight">
      {title}
    </h2>
    {description && <p className="mt-1.5 max-w-2xl leading-relaxed text-teal/80">{description}</p>}
  </div>
);

export default async function CalmHubPage({ params }: PageProps<"/[locale]/calm-hub">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { calmHub: t, media } = await getDictionary(locale);
  const href = (path: string) => localizedHref(locale, path);

  const cards = getLocalizedArticles(locale).map((a) => toCardData(locale, t, a));
  const featured = getLocalizedArticle(locale, "everyday-stress");

  return (
    <>
      {/* Hero: Wadi Rum, Jordan */}
      <section aria-labelledby="hub-title" className="relative isolate overflow-hidden bg-teal-deep">
        <Photo id="wadiRum" locale={locale} sizes="100vw" priority className="-z-20" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(27_58_56/0.35)_0%,rgb(27_58_56/0.7)_60%,rgb(27_58_56/0.92)_100%)]" />
        <Container className="pb-12 pt-16 text-cream sm:pb-16 sm:pt-24">
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-cream/15 px-3.5 py-1.5 text-sm font-semibold text-mint ring-1 ring-cream/20 backdrop-blur ltr:uppercase ltr:tracking-[0.12em]">
            {t.intro.eyebrow}
          </p>
          <h1
            id="hub-title"
            className="mt-4 max-w-3xl animate-fade-up text-[2.125rem] font-semibold leading-[1.12] [animation-delay:80ms] sm:text-5xl ltr:tracking-tight rtl:leading-snug"
          >
            {t.intro.title}
          </h1>
          <p className="mt-4 max-w-2xl animate-fade-up text-base leading-relaxed text-cream/85 [animation-delay:140ms] sm:text-lg">
            {t.intro.description}
          </p>
          <p className="mt-4 animate-fade-up text-sm font-medium text-mint [animation-delay:200ms]">{t.intro.note}</p>
        </Container>
      </section>

      <Container className="space-y-12 pb-16 pt-8 sm:space-y-16 sm:pb-24 sm:pt-12">
        {/* Featured read */}
        <section aria-labelledby="featured-read-title" className="animate-fade-up [animation-delay:220ms]">
          <Link
            href={href(`/calm-hub/${featured.slug}`)}
            className="group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[2rem] p-6 text-cream shadow-lift transition-transform duration-300 active:scale-[0.99] sm:min-h-[26rem] sm:p-10"
          >
            <Photo id="mistyForest" locale={locale} sizes="(min-width: 1152px) 1088px, 100vw" decorative className="-z-20 transition-transform duration-[1.5s] group-hover:scale-105" />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-teal-deep via-teal-deep/60 to-teal-deep/5" />
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-teal">
              <Sparkles aria-hidden="true" className="size-3.5" />
              {t.featured.eyebrow}
            </span>
            <h2 id="featured-read-title" className="mt-3 max-w-2xl text-2xl font-semibold leading-tight sm:text-4xl ltr:tracking-tight">
              {featured.content.title}
            </h2>
            <p className="mt-2 max-w-xl leading-relaxed text-cream/85">{featured.content.summary}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <span className="inline-flex min-h-12 items-center gap-2 rounded-full bg-cream px-6 font-semibold text-teal transition-colors group-hover:bg-white">
                {t.featured.cta}
                <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm text-cream/80">
                <Clock aria-hidden="true" className="size-4" />
                {fill(t.card.minutes, { minutes: featured.readingMinutes })}
              </span>
            </div>
          </Link>
        </section>

        {/* Quick calm rail */}
        <section aria-labelledby="quick-calm-title" className="reveal">
          <SectionTitle id="quick-calm-title" title={t.quickCalm.title} description={t.quickCalm.description} />
          <ul className="scrollbar-none -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3.5 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0">
            {QUICK.map(({ key, path, photo }) => {
              const item = t.quickCalm.items[key];
              return (
                <li key={key} className="w-[62%] max-w-[15rem] shrink-0 snap-start sm:w-[38%] lg:w-auto lg:max-w-none">
                  <Link
                    href={href(path)}
                    className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-3xl p-4 text-cream shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift active:scale-[0.98] lg:aspect-[16/10] lg:p-5"
                  >
                    <Photo id={photo} locale={locale} sizes="(min-width: 1024px) 360px, 240px" decorative className="-z-20 transition-transform duration-700 group-hover:scale-110" />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-teal-deep/95 via-teal-deep/40 to-transparent" />
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="mt-1 line-clamp-3 text-sm leading-snug text-cream/85">{item.text}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Watch and breathe */}
        <section aria-labelledby="watch-title" className="reveal">
          <SectionTitle id="watch-title" title={t.watch.title} description={t.watch.description} />
          <div className="grid gap-5 md:grid-cols-2">
            <Video id="calmLake" locale={locale} t={media} />
            <Video id="flowingStream" locale={locale} t={media} />
          </div>
        </section>

        {/* Library */}
        <section aria-labelledby="library-title">
          <SectionTitle id="library-title" title={t.libraryTitle} />
          <LibraryBrowser
            locale={locale}
            articles={cards}
            categories={CATEGORY_IDS.map((id) => ({ id, label: t.categories[id], image: photos[categoryPhotos[id]].image }))}
            labels={{
              topicsTitle: t.topics.title,
              searchLabel: t.search.label,
              searchPlaceholder: t.search.placeholder,
              clearSearch: t.search.clear,
              filterLabel: t.filters.label,
              all: t.filters.all,
              results: t.results,
              emptyTitle: t.empty.title,
              emptyText: t.empty.text,
              reset: t.empty.reset,
              read: t.card.read,
            }}
          />
        </section>

        <SupportLinks t={t} hrefs={{ sos: href("/sos"), stressCheck: href("/stress-check"), referral: href("/referral") }} />
        <UrgentAndDisclaimer t={t} sosHref={href("/sos")} />
      </Container>
    </>
  );
}
