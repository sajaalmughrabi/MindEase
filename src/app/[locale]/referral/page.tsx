import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, BookOpen, Gauge, Info, LifeBuoy, Lock, Phone, SearchX, ShieldAlert, type LucideIcon } from "lucide-react";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { localizedHref } from "@/lib/navigation";
import { GROUP_ORDER, VERIFIED_ON, referralServices, referralSources } from "@/content/referral";
import { Container } from "@/components/ui/Container";
import { SourcesList } from "@/components/ui/SourcesList";
import { ServiceCard } from "@/components/referral/ServiceCard";

/** Formats the fixed verification date (Western digits in both languages, for consistency with phone numbers). */
function formatVerifiedDate(locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-JO-u-nu-latn" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${VERIFIED_ON}T00:00:00Z`));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/referral">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { referral } = await getDictionary(locale);
  return {
    title: referral.meta.title,
    description: referral.meta.description,
    alternates: { languages: { en: "/en/referral", ar: "/ar/referral" } },
  };
}

export default async function ReferralPage({ params }: PageProps<"/[locale]/referral">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.referral;
  const href = (path: string) => localizedHref(locale, path);
  const date = formatVerifiedDate(locale);
  const sourceById = (id: string) => referralSources.find((s) => s.id === id)!;

  const toc = [
    { id: "directory", label: t.toc.directory },
    { id: "steps", label: t.toc.steps },
    { id: "confidentiality", label: t.toc.confidentiality },
    { id: "sources", label: t.toc.sources },
  ];

  const explore: { href: string; icon: LucideIcon; title: string; text: string }[] = [
    { href: href("/sos"), icon: LifeBuoy, title: dict.nav.sos, text: t.explore.sos },
    { href: href("/stress-check"), icon: Gauge, title: dict.nav.stressCheck, text: t.explore.stressCheck },
    { href: href("/calm-hub"), icon: BookOpen, title: dict.nav.calmHub, text: t.explore.calmHub },
  ];

  return (
    <>
      {/* Introduction + emergency */}
      <section aria-labelledby="referral-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_90%_0%,rgb(143_175_157/0.2),transparent_70%)] rtl:-scale-x-100"
        />
        <Container className="relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{t.intro.eyebrow}</p>
            <h1
              id="referral-title"
              className="mt-3 animate-fade-up text-4xl font-semibold leading-tight text-teal sm:text-5xl ltr:tracking-tight rtl:leading-snug"
            >
              {t.intro.title}
            </h1>
            <p className="mt-5 max-w-2xl animate-fade-up text-lg leading-relaxed text-teal/80 [animation-delay:100ms]">
              {t.intro.description}
            </p>
            <p className="mt-6 inline-flex items-start gap-2.5 rounded-2xl bg-mint px-4 py-3 text-sm font-medium text-teal">
              <BadgeCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
              {fill(t.intro.verifiedNote, { date })}
            </p>
            <nav aria-label={t.toc.label} className="mt-7">
              <ul className="flex flex-wrap gap-2">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="inline-flex rounded-full border border-sage/40 bg-white/60 px-4 py-2 text-sm font-medium text-teal/80 transition-colors hover:border-sage hover:bg-mint hover:text-teal"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Shown first on small screens so emergency guidance is visible without scrolling. */}
          <aside
            aria-labelledby="referral-emergency-title"
            className="order-first rounded-3xl bg-teal p-6 text-cream shadow-lift sm:p-7 lg:order-none"
          >
            <div className="flex items-center gap-3">
              <ShieldAlert aria-hidden="true" className="size-6 text-mint" strokeWidth={1.75} />
              <h2 id="referral-emergency-title" className="text-xl font-semibold">
                {t.emergency.title}
              </h2>
            </div>
            <p className="mt-3 leading-relaxed text-cream/90">{t.emergency.text}</p>
            <a
              href="tel:911"
              className="mt-5 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-cream px-6 py-3 text-lg font-semibold text-teal transition-colors hover:bg-mint focus-visible:outline-cream"
            >
              <Phone aria-hidden="true" className="size-5" />
              {t.emergency.call}
            </a>
          </aside>
        </Container>
      </section>

      <Container className="space-y-16 pb-20 sm:pb-28">
        {/* Directory */}
        <section id="directory" aria-labelledby="directory-title">
          <h2 id="directory-title" className="text-3xl font-semibold text-teal ltr:tracking-tight">
            {t.directory.title}
          </h2>
          <p className="mt-2 max-w-2xl text-teal/80">{t.directory.description}</p>

          <div className="mt-8 space-y-10">
            {GROUP_ORDER.map((group) => {
              const services = referralServices.filter((s) => s.group === group);
              if (services.length === 0) return null;
              return (
                <section key={group} aria-labelledby={`group-${group}`}>
                  <h3 id={`group-${group}`} className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">
                    {t.groups[group]}
                  </h3>
                  <ul className={`mt-4 grid gap-5 ${services.length > 1 ? "lg:grid-cols-2" : ""}`}>
                    {services.map((service) => (
                      <li key={service.id}>
                        <ServiceCard service={service} sources={service.sourceIds.map(sourceById)} t={t} />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          <aside
            aria-labelledby="not-listed-title"
            className="mt-8 flex gap-4 rounded-3xl border border-dashed border-sage/50 bg-white/50 p-6"
          >
            <SearchX aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal/80" />
            <div>
              <h3 id="not-listed-title" className="font-semibold text-teal">
                {t.notListed.title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-teal/80">{t.notListed.text}</p>
            </div>
          </aside>
        </section>

        {/* How to seek help */}
        <section id="steps" aria-labelledby="steps-title">
          <h2 id="steps-title" className="text-3xl font-semibold text-teal ltr:tracking-tight">
            {t.steps.title}
          </h2>
          <p className="mt-2 text-teal/80">{t.steps.intro}</p>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {t.steps.items.map((step, i) => (
              <li key={step.title} className="flex flex-col rounded-2xl bg-mint/60 p-5">
                <span
                  aria-hidden="true"
                  className="flex size-8 items-center justify-center rounded-full bg-white text-sm font-semibold text-teal"
                >
                  {i + 1}
                </span>
                <h3 className="mt-3 font-semibold text-teal">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-teal/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Confidentiality */}
        <section id="confidentiality" aria-labelledby="confidentiality-title">
          <div className="flex items-center gap-3">
            <Lock aria-hidden="true" className="size-6 text-sage" />
            <h2 id="confidentiality-title" className="text-3xl font-semibold text-teal ltr:tracking-tight">
              {t.confidentiality.title}
            </h2>
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {t.confidentiality.items.map((item) => (
              <li key={item.title} className="rounded-2xl border border-sage/30 bg-white/70 p-5">
                <h3 className="font-semibold text-teal">{item.title}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-teal/80">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Other MindEase sections */}
        <nav aria-labelledby="referral-explore-title">
          <h2 id="referral-explore-title" className="text-xl font-semibold text-teal">
            {t.explore.title}
          </h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {explore.map(({ href: to, icon: Icon, title, text }) => (
              <li key={to}>
                <Link
                  href={to}
                  className="flex h-full items-start gap-3 rounded-2xl border border-sage/30 bg-white/70 p-5 transition-colors hover:border-sage hover:bg-mint/50"
                >
                  <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
                  <span>
                    <span className="block font-semibold text-teal">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-teal/80">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <aside aria-labelledby="referral-disclaimer-title" className="flex gap-4 rounded-3xl border border-sage/30 bg-mint/50 p-6 sm:p-8">
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal" />
          <div>
            <h2 id="referral-disclaimer-title" className="font-semibold text-teal">
              {t.disclaimer.title}
            </h2>
            <p className="mt-2 leading-relaxed text-teal/80">{t.disclaimer.text}</p>
          </div>
        </aside>

        <SourcesList t={{ ...t.sources, note: fill(t.sources.note, { date }) }} sources={referralSources} />
      </Container>
    </>
  );
}
