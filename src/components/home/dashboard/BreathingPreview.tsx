import Link from "next/link";
import { ArrowRight, Wind } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

/**
 * A looping, CSS-only preview of the SOS breathing exercise (4 s in, 6 s out, no hold). The
 * animated circle and words are decorative; the real, controllable exercise is one tap away.
 * Under prefers-reduced-motion the circle stays still and shows "Breathe slowly".
 */
export function BreathingPreview({ t, href }: { t: Dictionary["home"]["dashboard"]["breathing"]; href: string }) {
  return (
    <section
      aria-labelledby="breathing-preview-title"
      className="flex flex-col rounded-[2rem] border border-sage/25 bg-mint p-5 shadow-soft sm:p-7"
    >
      <p className="flex items-center gap-2 text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">
        <Wind aria-hidden="true" className="size-4" />
        {t.eyebrow}
      </p>
      <h2 id="breathing-preview-title" className="mt-2 text-xl font-semibold text-teal sm:text-2xl ltr:tracking-tight">
        {t.title}
      </h2>

      <div aria-hidden="true" className="relative mx-auto my-6 grid size-44 place-items-center sm:size-48">
        <div className="absolute inset-0 rounded-full border border-sage/40" />
        <div className="absolute inset-0 animate-breathe-guide rounded-full bg-sage/30 motion-reduce:scale-90" />
        <div className="absolute inset-[18%] animate-breathe-guide rounded-full bg-sage/45 [animation-delay:-0.4s] motion-reduce:scale-90" />
        <div className="relative grid size-24 place-items-center rounded-full bg-teal text-center text-sm font-semibold text-cream shadow-lift">
          <span className="col-start-1 row-start-1 animate-breathe-in-label motion-reduce:hidden">{t.inhale}</span>
          <span className="col-start-1 row-start-1 animate-breathe-out-label opacity-0 motion-reduce:hidden">{t.exhale}</span>
          <span className="col-start-1 row-start-1 hidden px-2 motion-reduce:block">{t.still}</span>
        </div>
      </div>

      <p className="leading-relaxed text-teal/80">{t.text}</p>
      <Link
        href={href}
        className="group mt-5 inline-flex min-h-12 items-center justify-center gap-2 self-start rounded-full border border-teal/25 bg-white/70 px-5 py-2.5 font-semibold text-teal transition-all duration-300 hover:border-teal/50 hover:bg-white active:scale-[0.98]"
      >
        {t.cta}
        <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
      </Link>
    </section>
  );
}
