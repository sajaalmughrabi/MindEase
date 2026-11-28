import { ArrowDown, CircleCheck, ShieldAlert } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/media/Photo";

export interface TocItem {
  id: string;
  label: string;
}

interface SosIntroProps {
  t: Dictionary["sos"]["intro"];
  toc: TocItem[];
  urgentId: string;
  locale: Locale;
}

/**
 * Immersive opening: a still mountain lake behind a calm teal veil, the page promise, and the
 * emergency guidance kept prominent directly underneath (never behind a scroll or a tap).
 */
export function SosIntro({ t, toc, urgentId, locale }: SosIntroProps) {
  return (
    <section aria-labelledby="sos-title">
      <div className="relative isolate overflow-hidden bg-teal-deep">
        <Photo id="mountainLake" locale={locale} sizes="100vw" priority className="-z-20 opacity-90" />
        {/* Veil keeps text at high contrast over any part of the photo. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(27_58_56/0.55)_0%,rgb(27_58_56/0.72)_55%,rgb(27_58_56/0.94)_100%)]" />
        <div aria-hidden="true" className="absolute -bottom-24 start-1/2 -z-10 size-[28rem] -translate-x-1/2 animate-breathe rounded-full bg-sage/20 blur-3xl rtl:translate-x-1/2" />

        <Container className="pb-24 pt-12 text-cream sm:pb-28 sm:pt-20">
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full bg-cream/15 px-3.5 py-1.5 text-sm font-semibold text-mint ring-1 ring-cream/20 backdrop-blur ltr:uppercase ltr:tracking-[0.12em]">
            <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-mint" />
            {t.eyebrow}
          </p>
          <h1
            id="sos-title"
            className="mt-5 max-w-3xl animate-fade-up text-[2.125rem] font-semibold leading-[1.12] [animation-delay:80ms] sm:text-5xl lg:text-6xl ltr:tracking-tight rtl:leading-[1.35]"
          >
            {t.title}
          </h1>
          <p className="mt-5 max-w-2xl animate-fade-up text-base leading-relaxed text-cream/85 [animation-delay:160ms] sm:text-lg">
            {t.description}
          </p>
          <p className="mt-6 inline-flex max-w-2xl animate-fade-up items-start gap-2.5 rounded-2xl bg-cream/12 px-4 py-3 text-sm font-medium text-cream ring-1 ring-cream/20 backdrop-blur [animation-delay:220ms] sm:text-base">
            <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-mint" />
            {t.stopAnytime}
          </p>

          <nav aria-label={t.tocLabel} className="mt-7 animate-fade-up [animation-delay:280ms]">
            <ul className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
              {toc.map((item) => (
                <li key={item.id} className="shrink-0">
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-cream/12 px-4 text-sm font-semibold text-cream ring-1 ring-cream/25 backdrop-blur transition-colors hover:bg-cream hover:text-teal focus-visible:outline-cream"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </div>

      {/* Emergency guidance — kept prominent, overlapping the hero so it's seen immediately. */}
      <Container className="relative -mt-14 sm:-mt-16">
        <aside
          aria-labelledby="sos-emergency-title"
          className="animate-fade-up rounded-3xl border-2 border-teal bg-white p-5 shadow-lift [animation-delay:320ms] sm:p-7"
        >
          <div className="flex items-start gap-4">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal text-cream">
              <ShieldAlert aria-hidden="true" className="size-6" strokeWidth={1.75} />
            </span>
            <div>
              <h2 id="sos-emergency-title" className="text-lg font-semibold text-teal">
                {t.emergency.title}
              </h2>
              <p className="mt-1.5 leading-relaxed text-teal/80">{t.emergency.text}</p>
              <a
                href={`#${urgentId}`}
                className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-teal underline decoration-sage decoration-2 underline-offset-4 hover:decoration-teal"
              >
                {t.emergency.link}
                <ArrowDown aria-hidden="true" className="size-4" />
              </a>
            </div>
          </div>
        </aside>
      </Container>
    </section>
  );
}
