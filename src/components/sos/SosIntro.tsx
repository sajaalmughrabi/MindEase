import { ArrowDown, CircleCheck, ShieldAlert } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/ui/Container";

export interface TocItem {
  id: string;
  label: string;
}

interface SosIntroProps {
  t: Dictionary["sos"]["intro"];
  toc: TocItem[];
  urgentId: string;
}

export function SosIntro({ t, toc, urgentId }: SosIntroProps) {
  return (
    <section aria-labelledby="sos-title" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_90%_0%,rgb(143_175_157/0.2),transparent_70%)] rtl:-scale-x-100"
      />
      <Container className="relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{t.eyebrow}</p>
          <h1
            id="sos-title"
            className="mt-3 animate-fade-up text-4xl font-semibold leading-tight text-teal sm:text-5xl ltr:tracking-tight rtl:leading-snug"
          >
            {t.title}
          </h1>
          <p className="mt-5 max-w-2xl animate-fade-up text-lg leading-relaxed text-teal/80 [animation-delay:100ms]">
            {t.description}
          </p>
          <p className="mt-6 inline-flex animate-fade-up items-start gap-2.5 rounded-2xl bg-mint px-4 py-3 font-medium text-teal [animation-delay:180ms]">
            <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
            {t.stopAnytime}
          </p>

          <nav aria-label={t.tocLabel} className="mt-8">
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

        {/* Emergency guidance — kept prominent and above the fold. */}
        <aside
          aria-labelledby="sos-emergency-title"
          className="rounded-3xl border-2 border-teal bg-white p-6 shadow-soft sm:p-7"
        >
          <div className="flex items-start gap-4">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-teal text-cream">
              <ShieldAlert aria-hidden="true" className="size-6" strokeWidth={1.75} />
            </span>
            <div>
              <h2 id="sos-emergency-title" className="text-lg font-semibold text-teal">
                {t.emergency.title}
              </h2>
              <p className="mt-2 leading-relaxed text-teal/80">{t.emergency.text}</p>
              <a
                href={`#${urgentId}`}
                className="mt-4 inline-flex items-center gap-2 font-semibold text-teal underline decoration-sage decoration-2 underline-offset-4 hover:decoration-teal"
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
