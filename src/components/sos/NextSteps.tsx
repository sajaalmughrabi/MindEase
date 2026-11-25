import Link from "next/link";
import { Armchair, ArrowRight, Clock, GlassWater, MessageCircle, Stethoscope, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

type StepKey = keyof Dictionary["sos"]["nextSteps"]["items"];

const STEPS: { key: StepKey; icon: LucideIcon }[] = [
  { key: "comfortable", icon: Armchair },
  { key: "water", icon: GlassWater },
  { key: "trusted", icon: MessageCircle },
  { key: "break", icon: Clock },
  { key: "professional", icon: Stethoscope },
];

export function NextSteps({ t, referralHref }: { t: Dictionary["sos"]["nextSteps"]; referralHref: string }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {STEPS.map(({ key, icon: Icon }) => {
        const item = t.items[key];
        return (
          <li key={key} className="flex flex-col rounded-2xl border border-sage/25 bg-cream/70 p-5">
            <Icon aria-hidden="true" className="size-6 text-sage" strokeWidth={1.75} />
            <h3 className="mt-4 font-semibold text-teal">{item.title}</h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-teal/80">{item.text}</p>
            {"link" in item && (
              <Link
                href={referralHref}
                className="mt-4 inline-flex min-h-6 items-center gap-1.5 text-sm font-semibold text-teal underline decoration-sage underline-offset-4 hover:decoration-teal"
              >
                {item.link}
                <ArrowRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}
