import Link from "next/link";
import { ArrowRight, LifeBuoy, Siren } from "lucide-react";

interface SosCardProps {
  t: { eyebrow: string; title: string; text: string };
  cta: string;
  urgentLabel: string;
  href: string;
  urgentHref: string;
  className?: string;
}

/** The most prominent card on the dashboard: one tap to SOS Relief, one to urgent-help guidance. */
export function SosCard({ t, cta, urgentLabel, href, urgentHref, className = "" }: SosCardProps) {
  return (
    <section
      aria-labelledby="sos-card-title"
      className={`relative isolate overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_90%_at_100%_0%,#3a6b66_0%,var(--color-teal)_45%,var(--color-teal-deep)_100%)] p-6 text-cream shadow-lift sm:p-8 rtl:bg-[radial-gradient(120%_90%_at_0%_0%,#3a6b66_0%,var(--color-teal)_45%,var(--color-teal-deep)_100%)] ${className}`}
    >
      {/* Slow "breathing" rings: decorative only. */}
      <div aria-hidden="true" className="pointer-events-none absolute -end-16 -top-16 -z-10 size-64">
        <div className="absolute inset-0 animate-breathe rounded-full bg-sage/15" />
        <div className="absolute inset-8 animate-breathe rounded-full bg-sage/20 [animation-delay:-2.5s]" />
        <div className="absolute inset-16 rounded-full bg-sage/25" />
      </div>

      <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-cream/15 ring-1 ring-cream/25">
        <LifeBuoy aria-hidden="true" className="size-6 text-mint" strokeWidth={1.75} />
      </span>
      <p className="mt-5 text-sm font-semibold text-mint ltr:uppercase ltr:tracking-[0.14em]">{t.eyebrow}</p>
      <h2 id="sos-card-title" className="mt-2 text-2xl font-semibold leading-tight sm:text-3xl ltr:tracking-tight">
        {t.title}
      </h2>
      <p className="mt-3 max-w-md leading-relaxed text-cream/80">{t.text}</p>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link
          href={href}
          className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-cream px-6 py-3 font-semibold text-teal shadow-soft transition-all duration-300 hover:bg-white hover:shadow-lift active:scale-[0.98]"
        >
          {cta}
          <ArrowRight aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
        </Link>
        <Link
          href={urgentHref}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-cream/90 underline decoration-cream/40 underline-offset-4 hover:text-cream hover:decoration-cream focus-visible:outline-cream"
        >
          <Siren aria-hidden="true" className="size-4 shrink-0" />
          {urgentLabel}
        </Link>
      </div>
    </section>
  );
}
