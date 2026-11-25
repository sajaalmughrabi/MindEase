"use client";

import Link from "next/link";
import type { RefObject } from "react";
import { ArrowRight, Leaf, LifeBuoy, HeartHandshake, PencilLine, RotateCcw, Sprout, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { QUESTIONS, type QuestionId, type Reflection } from "@/lib/stress-check";
import { Button } from "@/components/ui/Button";

export interface StressHrefs {
  sos: string;
  sosBreathing: string;
  sosNextSteps: string;
  calmHub: string;
  referral: string;
}

type RecKey = keyof Dictionary["stress"]["results"]["recs"];

/** Which page a recommendation links to, if any. */
const REC_LINKS: Partial<Record<RecKey, keyof StressHrefs>> = {
  relax: "sosBreathing",
  overwhelmed: "sosNextSteps",
  tension: "calmHub",
  breaks: "calmHub",
  dailyLife: "referral",
};

interface StressResultsProps {
  headingRef: RefObject<HTMLHeadingElement | null>;
  reflection: Reflection;
  t: Dictionary["stress"];
  navLabels: { sos: string; calmHub: string; referral: string };
  hrefs: StressHrefs;
  onChangeAnswers: () => void;
  onReset: () => void;
}

export function StressResults({ headingRef, reflection, t, navLabels, hrefs, onChangeAnswers, onReset }: StressResultsProps) {
  const r = t.results;
  const { summary, flagged } = reflection;

  const recKeys: RecKey[] = [...flagged];
  if (summary === "several") recKeys.push("dailyLife");
  if (recKeys.length === 0) recKeys.push("general");

  const explore: { href: string; label: string; icon: LucideIcon }[] = [
    { href: hrefs.sos, label: navLabels.sos, icon: LifeBuoy },
    { href: hrefs.calmHub, label: navLabels.calmHub, icon: Leaf },
    { href: hrefs.referral, label: navLabels.referral, icon: HeartHandshake },
  ];

  return (
    <div>
      <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold text-teal outline-none focus-visible:outline-2">
        {r.title}
      </h2>
      <p className="mt-2 text-teal/80">{r.intro}</p>

      {/* Summary */}
      <div className="mt-6 rounded-3xl bg-mint p-6 sm:p-7">
        <div className="flex items-start gap-4">
          <Sprout aria-hidden="true" className="mt-1 size-6 shrink-0 text-teal" strokeWidth={1.75} />
          <div>
            <h3 className="text-xl font-semibold leading-snug text-teal">{r.summaries[summary].title}</h3>
            <p className="mt-2 leading-relaxed text-teal/80">{r.summaries[summary].text}</p>
          </div>
        </div>
      </div>

      {/* Why */}
      <div className="mt-6 rounded-2xl border border-sage/30 bg-white/80 p-5 sm:p-6">
        <h3 className="font-semibold text-teal">{r.whyTitle}</h3>
        <p className="mt-2 leading-relaxed text-teal/80">
          {flagged.length === 0 ? r.whyNone : fill(r.whyCount, { count: flagged.length, total: QUESTIONS.length })}
        </p>
        {flagged.length > 0 && (
          <div className="mt-3">
            <p className="text-sm font-medium text-teal/80">{r.areasLabel}</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {flagged.map((id: QuestionId) => (
                <li key={id} className="rounded-full bg-mint px-3 py-1 text-sm font-medium text-teal">
                  {t.questions[id].area}
                </li>
              ))}
            </ul>
          </div>
        )}
        <details className="group mt-4 text-sm">
          <summary className="cursor-pointer font-semibold text-teal underline decoration-sage underline-offset-4">
            {r.ruleTitle}
          </summary>
          <p className="mt-2 leading-relaxed text-teal/80">{r.rule}</p>
        </details>
      </div>

      {/* Recommendations */}
      <section aria-labelledby="stress-recs-title" className="mt-8">
        <h3 id="stress-recs-title" className="text-xl font-semibold text-teal">
          {r.nextStepsTitle}
        </h3>
        <p className="mt-1 text-teal/80">{r.nextStepsIntro}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {recKeys.map((key) => {
            const rec = r.recs[key];
            const linkKey = REC_LINKS[key];
            return (
              <li key={key} className="flex flex-col rounded-2xl border border-sage/25 bg-cream/80 p-5">
                <h4 className="font-semibold text-teal">{rec.title}</h4>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-teal/80">{rec.text}</p>
                {linkKey && "link" in rec && (
                  <Link
                    href={hrefs[linkKey]}
                    className="mt-3 inline-flex min-h-6 items-center gap-1.5 text-sm font-semibold text-teal underline decoration-sage underline-offset-4 hover:decoration-teal"
                  >
                    {rec.link}
                    <ArrowRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Explore */}
      <nav aria-labelledby="stress-explore-title" className="mt-8">
        <h3 id="stress-explore-title" className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">
          {r.exploreTitle}
        </h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-3">
          {explore.map(({ href, label, icon: Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex items-center gap-3 rounded-2xl border border-sage/30 bg-white/80 px-4 py-3 font-medium text-teal transition-colors hover:border-sage hover:bg-mint/50"
              >
                <Icon aria-hidden="true" className="size-5 shrink-0 text-sage" />
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Actions */}
      <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-sage/25 pt-6">
        <Button variant="secondary" onClick={onChangeAnswers} icon={<PencilLine aria-hidden="true" className="size-5" />}>
          {r.changeAnswers}
        </Button>
        <Button variant="secondary" onClick={onReset} icon={<RotateCcw aria-hidden="true" className="size-5" />}>
          {r.startAgain}
        </Button>
        <p className="w-full text-sm text-teal/80">{r.resetNote}</p>
      </div>
    </div>
  );
}
