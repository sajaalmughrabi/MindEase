import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CircleCheck, Info, LifeBuoy } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/lib/navigation";
import { stressSources } from "@/content/sources";
import { Container } from "@/components/ui/Container";
import { SourcesList } from "@/components/ui/SourcesList";
import { StressCheck } from "@/components/stress/StressCheck";
import { StressSafetyNotice } from "@/components/stress/StressSafetyNotice";

export async function generateMetadata({ params }: PageProps<"/[locale]/stress-check">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { stress } = await getDictionary(locale);
  return {
    title: stress.meta.title,
    description: stress.meta.description,
    alternates: { languages: { en: "/en/stress-check", ar: "/ar/stress-check" } },
  };
}

export default async function StressCheckPage({ params }: PageProps<"/[locale]/stress-check">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.stress;
  const href = (path: string) => localizedHref(locale, path);
  const sosHref = href("/sos");

  return (
    <>
      {/* Introduction */}
      <section aria-labelledby="stress-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_90%_0%,rgb(143_175_157/0.2),transparent_70%)] rtl:-scale-x-100"
        />
        <Container className="relative py-14 sm:py-20">
          <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{t.intro.eyebrow}</p>
          <h1
            id="stress-title"
            className="mt-3 animate-fade-up text-4xl font-semibold leading-tight text-teal sm:text-5xl ltr:tracking-tight rtl:leading-snug"
          >
            {t.intro.title}
          </h1>
          <p className="mt-5 max-w-2xl animate-fade-up text-lg leading-relaxed text-teal/80 [animation-delay:100ms]">
            {t.intro.description}
          </p>
          <ul className="mt-7 grid max-w-3xl gap-3 sm:grid-cols-2">
            {t.intro.facts.map((fact) => (
              <li key={fact} className="flex items-start gap-2.5 rounded-2xl bg-white/60 px-4 py-3 text-teal/85 ring-1 ring-sage/25">
                <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
                {fact}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-teal/80">
            <span className="inline-flex items-start gap-2.5">
              <LifeBuoy aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal" />
              {t.sosShortcut.text}
            </span>
            <Link
              href={sosHref}
              className="font-semibold text-teal underline decoration-sage decoration-2 underline-offset-4 hover:decoration-teal"
            >
              {t.sosShortcut.link}
            </Link>
          </p>
        </Container>
      </section>

      <Container className="space-y-12 pb-20 sm:pb-28">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <StressCheck
            t={t}
            navLabels={{ sos: dict.nav.sos, calmHub: dict.nav.calmHub, referral: dict.nav.referral }}
            hrefs={{
              sos: sosHref,
              sosBreathing: `${sosHref}#breathing`,
              sosNextSteps: `${sosHref}#next-steps`,
              calmHub: href("/calm-hub"),
              referral: href("/referral"),
            }}
          />
          <div className="lg:sticky lg:top-24">
            <StressSafetyNotice t={t.safety} sosHref={sosHref} />
          </div>
        </div>

        <section aria-labelledby="stress-limitations-title" className="rounded-3xl border border-sage/30 bg-mint/50 p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <Info aria-hidden="true" className="size-5 text-teal" />
            <h2 id="stress-limitations-title" className="text-lg font-semibold text-teal">
              {t.limitations.title}
            </h2>
          </div>
          <ul className="mt-4 list-disc space-y-2 ps-6 leading-relaxed text-teal/80 marker:text-sage">
            {t.limitations.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <SourcesList t={t.sources} sources={stressSources} />
      </Container>
    </>
  );
}
