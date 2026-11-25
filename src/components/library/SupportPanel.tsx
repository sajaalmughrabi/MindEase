import Link from "next/link";
import { Gauge, HeartHandshake, Info, LifeBuoy, ShieldAlert, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

interface SupportPanelProps {
  t: Dictionary["calmHub"];
  hrefs: { sos: string; stressCheck: string; referral: string };
}

/** Links to other MindEase sections, urgent-help guidance, and the library disclaimer. */
export function SupportLinks({ t, hrefs }: SupportPanelProps) {
  const items: { href: string; icon: LucideIcon; title: string; text: string }[] = [
    { href: hrefs.sos, icon: LifeBuoy, ...t.support.sos },
    { href: hrefs.stressCheck, icon: Gauge, ...t.support.stressCheck },
    { href: hrefs.referral, icon: HeartHandshake, ...t.support.referral },
  ];
  return (
    <nav aria-labelledby="library-support-title">
      <h2 id="library-support-title" className="text-xl font-semibold text-teal">
        {t.support.title}
      </h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-3">
        {items.map(({ href, icon: Icon, title, text }) => (
          <li key={href}>
            <Link
              href={href}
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
  );
}

export function UrgentAndDisclaimer({ t, sosHref }: { t: Dictionary["calmHub"]; sosHref: string }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <aside aria-labelledby="library-urgent-title" className="rounded-3xl bg-teal p-6 text-cream sm:p-7">
        <div className="flex items-center gap-3">
          <ShieldAlert aria-hidden="true" className="size-5 text-mint" />
          <h2 id="library-urgent-title" className="text-lg font-semibold">
            {t.urgent.title}
          </h2>
        </div>
        <p className="mt-3 leading-relaxed text-cream/90">{t.urgent.text}</p>
        <Link
          href={sosHref}
          className="mt-5 inline-flex min-h-11 items-center rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-teal hover:bg-mint focus-visible:outline-cream"
        >
          {t.urgent.link}
        </Link>
      </aside>
      <aside aria-labelledby="library-disclaimer-title" className="rounded-3xl border border-sage/30 bg-mint/50 p-6 sm:p-7">
        <div className="flex items-center gap-3">
          <Info aria-hidden="true" className="size-5 text-teal" />
          <h2 id="library-disclaimer-title" className="text-lg font-semibold text-teal">
            {t.disclaimer.title}
          </h2>
        </div>
        <p className="mt-3 leading-relaxed text-teal/80">{t.disclaimer.text}</p>
      </aside>
    </div>
  );
}
