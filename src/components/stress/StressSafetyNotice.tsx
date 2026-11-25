import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

/** Calm, always-visible safety notice. Lists no phone numbers by design. */
export function StressSafetyNotice({ t, sosHref }: { t: Dictionary["stress"]["safety"]; sosHref: string }) {
  return (
    <aside aria-labelledby="stress-safety-title" className="rounded-3xl border-2 border-teal/80 bg-white p-6 shadow-soft">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal text-cream">
          <ShieldCheck aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </span>
        <h2 id="stress-safety-title" className="text-lg font-semibold text-teal">
          {t.title}
        </h2>
      </div>
      <p className="mt-4 leading-relaxed text-teal/80">{t.limits}</p>
      <p className="mt-3 leading-relaxed font-medium text-teal">{t.urgent}</p>
      <p className="mt-3 text-sm leading-relaxed text-teal/80">{t.sos}</p>
      <Link
        href={sosHref}
        className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-teal-deep"
      >
        {t.link}
        <ArrowRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
      </Link>
    </aside>
  );
}
