import { ExternalLink, Info, Phone } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { ReferralService, ReferralSource } from "@/content/referral";
import { fill } from "@/lib/format";

interface ServiceCardProps {
  service: ReferralService;
  sources: ReferralSource[];
  t: Dictionary["referral"];
}

/** One directory entry. All text comes from the dictionary; contacts from content/referral.ts. */
export function ServiceCard({ service, sources, t }: ServiceCardProps) {
  const text = t.services[service.id];
  const headingId = `service-${service.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className={`flex h-full flex-col rounded-3xl border p-6 shadow-soft sm:p-7 ${
        service.urgent ? "border-2 border-teal bg-white" : "border-sage/30 bg-white/70"
      }`}
    >
      <h4 id={headingId} className="text-lg font-semibold leading-snug text-teal">
        {text.name}
      </h4>
      <p className="mt-2 leading-relaxed text-teal/80">{text.description}</p>

      {/* Contact */}
      <div className="mt-5">
        <p className="text-xs font-semibold text-teal/80 ltr:uppercase ltr:tracking-[0.12em]">{t.labels.contact}</p>
        {service.phones.length > 0 ? (
          <ul className="mt-2 space-y-2">
            {service.phones.map((phone) => (
              <li key={phone.tel}>
                <a
                  href={`tel:${phone.tel}`}
                  aria-label={fill(t.labels.call, { number: phone.display })}
                  className={`inline-flex min-h-11 items-center gap-2.5 rounded-full px-4 py-2 font-semibold transition-colors ${
                    service.urgent ? "bg-teal text-cream hover:bg-teal-deep" : "bg-mint text-teal hover:bg-sage/30"
                  }`}
                >
                  <Phone aria-hidden="true" className="size-4" />
                  <span dir="ltr" className="tabular-nums">
                    {phone.display}
                  </span>
                </a>
                {phone.labelKey && (
                  <span className="ms-3 text-sm text-teal/80">
                    {fill(t.phoneLabels[phone.labelKey], { ext: phone.extensions ?? "" })}
                  </span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 flex items-start gap-2 text-sm text-teal/80">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {t.labels.noPhone}
          </p>
        )}
      </div>

      {/* Documented details */}
      <div className="mt-5 flex-1">
        <p className="text-xs font-semibold text-teal/80 ltr:uppercase ltr:tracking-[0.12em]">{t.labels.details}</p>
        <ul className="mt-2 list-disc space-y-1.5 ps-5 text-[0.95rem] leading-relaxed text-teal/80 marker:text-sage">
          {text.facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
        <p className="mt-4 rounded-2xl bg-cream px-4 py-3 text-sm leading-relaxed text-teal/80">{text.note}</p>
      </div>

      {/* Sources */}
      <div className="mt-5 border-t border-sage/20 pt-4 text-sm">
        <span className="font-medium text-teal/80">{sources.length > 1 ? t.labels.sources : t.labels.source}: </span>
        {sources.map((s, i) => (
          <span key={s.id}>
            {i > 0 && <span aria-hidden="true"> · </span>}
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-6 items-center gap-1 text-teal underline decoration-sage/60 underline-offset-4 hover:decoration-teal"
            >
              {t.sources.items[s.id].publisher}
              <ExternalLink aria-hidden="true" className="size-3.5" />
              <span className="sr-only">{t.labels.opensInNewTab}</span>
            </a>
          </span>
        ))}
      </div>
    </article>
  );
}
