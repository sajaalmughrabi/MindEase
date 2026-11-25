import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/lib/navigation";
import { toCardData } from "@/lib/library-cards";
import { CATEGORY_IDS, getLocalizedArticles } from "@/content/library";
import { Container } from "@/components/ui/Container";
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

export default async function CalmHubPage({ params }: PageProps<"/[locale]/calm-hub">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { calmHub: t } = await getDictionary(locale);
  const href = (path: string) => localizedHref(locale, path);

  const cards = getLocalizedArticles(locale).map((a) => toCardData(locale, t, a));

  return (
    <>
      <section aria-labelledby="hub-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_90%_0%,rgb(143_175_157/0.2),transparent_70%)] rtl:-scale-x-100"
        />
        <Container className="relative py-14 sm:py-20">
          <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{t.intro.eyebrow}</p>
          <h1
            id="hub-title"
            className="mt-3 animate-fade-up text-4xl font-semibold leading-tight text-teal sm:text-5xl ltr:tracking-tight rtl:leading-snug"
          >
            {t.intro.title}
          </h1>
          <p className="mt-5 max-w-2xl animate-fade-up text-lg leading-relaxed text-teal/80 [animation-delay:100ms]">
            {t.intro.description}
          </p>
          <p className="mt-4 text-sm font-medium text-teal/80">{t.intro.note}</p>
        </Container>
      </section>

      <Container className="space-y-14 pb-20 sm:pb-28">
        <LibraryBrowser
          locale={locale}
          articles={cards}
          categories={CATEGORY_IDS.map((id) => ({ id, label: t.categories[id] }))}
          labels={{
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
        <SupportLinks t={t} hrefs={{ sos: href("/sos"), stressCheck: href("/stress-check"), referral: href("/referral") }} />
        <UrgentAndDisclaimer t={t} sosHref={href("/sos")} />
      </Container>
    </>
  );
}
