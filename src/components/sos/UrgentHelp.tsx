import { Hospital, PhoneCall, ShieldAlert, Users, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

const ACTION_ICONS: LucideIcon[] = [PhoneCall, Hospital, Users];

/**
 * Emergency guidance. Deliberately lists no phone numbers or services:
 * only verified, locally appropriate contacts should ever be added here.
 */
export function UrgentHelp({ id, t }: { id: string; t: Dictionary["sos"]["urgent"] }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="rounded-[2rem] bg-teal p-6 text-cream shadow-lift sm:p-10"
    >
      <div className="flex items-start gap-4">
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-cream text-teal">
          <ShieldAlert aria-hidden="true" className="size-6" strokeWidth={1.75} />
        </span>
        <div>
          <h2 id={`${id}-title`} className="text-2xl font-semibold sm:text-3xl ltr:tracking-tight">
            {t.title}
          </h2>
          <p className="mt-3 max-w-3xl text-lg leading-relaxed text-cream/90">{t.lead}</p>
        </div>
      </div>

      <ul className="mt-8 grid gap-3 md:grid-cols-3">
        {t.actions.map((action, i) => {
          const Icon = ACTION_ICONS[i % ACTION_ICONS.length];
          return (
            <li key={action} className="flex items-start gap-3 rounded-2xl bg-cream/10 p-5 ring-1 ring-cream/15">
              <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-mint" />
              <span className="font-medium leading-relaxed">{action}</span>
            </li>
          );
        })}
      </ul>

      <p className="mt-6 border-t border-cream/15 pt-5 text-cream/80">{t.note}</p>
    </section>
  );
}
