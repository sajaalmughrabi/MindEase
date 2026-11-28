"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Cloud, CloudLightning, CloudRain, CloudSun, Lock, RotateCcw, Sun, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

type MoodKey = keyof Dictionary["home"]["dashboard"]["mood"]["options"];

export interface MoodLinks {
  /** Primary suggestion for each mood. */
  primary: Record<MoodKey, string>;
  /** Extra support links shown for the most difficult option. */
  support: string;
  urgent: string;
}

const MOODS: { key: MoodKey; icon: LucideIcon; tone: string }[] = [
  { key: "clear", icon: Sun, tone: "text-[#b7832f]" },
  { key: "bright", icon: CloudSun, tone: "text-sage-ink" },
  { key: "cloudy", icon: Cloud, tone: "text-teal/70" },
  { key: "rainy", icon: CloudRain, tone: "text-teal" },
  { key: "stormy", icon: CloudLightning, tone: "text-teal-deep" },
];

/**
 * A momentary, private check-in: the selection lives only in this component's state. It is not
 * saved, sent or used to infer anything. Each option points to an existing MindEase resource.
 */
export function MoodCheckIn({ t, links }: { t: Dictionary["home"]["dashboard"]["mood"]; links: MoodLinks }) {
  const [mood, setMood] = useState<MoodKey | null>(null);
  const titleId = useId();
  const suggestion = mood ? t.suggestions[mood] : null;
  // Only the most difficult option adds support and urgent-help links.
  const extra = mood === "stormy" ? t.suggestions.stormy : null;

  return (
    <section
      aria-labelledby={titleId}
      className="relative overflow-hidden rounded-[2rem] border border-sage/25 bg-white/75 p-5 shadow-soft sm:p-7"
    >
      <h2 id={titleId} className="text-xl font-semibold text-teal sm:text-2xl ltr:tracking-tight">
        {t.title}
      </h2>
      <p className="mt-1.5 leading-relaxed text-teal/80">{t.subtitle}</p>

      {/*
        Phones: three tiles, then two wider ones (a 6-column grid with spans of 2 and 3), so every
        label, including "Overwhelmed", fits on one line at full size. From `sm`: one row of five.
      */}
      <div role="group" aria-label={t.groupLabel} className="mt-5 grid grid-cols-6 gap-2 sm:grid-cols-5 sm:gap-3">
        {MOODS.map(({ key, icon: Icon, tone }, index) => {
          const selected = mood === key;
          return (
            <button
              key={key}
              type="button"
              aria-pressed={selected}
              onClick={() => setMood(selected ? null : key)}
              className={`group flex min-h-20 min-w-0 flex-col items-center justify-center gap-1.5 rounded-2xl border px-1 py-3 text-center transition-all duration-300 active:scale-95 sm:col-span-1 sm:min-h-22 ${
                index < 3 ? "col-span-2" : "col-span-3"
              } ${
                selected
                  ? "border-teal bg-mint shadow-soft"
                  : "border-sage/25 bg-cream/60 hover:-translate-y-0.5 hover:border-sage/60 hover:bg-mint/60"
              }`}
            >
              <Icon
                aria-hidden="true"
                className={`size-7 transition-transform duration-300 ${tone} ${selected ? "animate-pop" : "group-hover:scale-110"}`}
                strokeWidth={1.75}
              />
              <span className={`max-w-full whitespace-nowrap text-sm leading-tight ${selected ? "font-semibold text-teal" : "font-medium text-teal/80"}`}>
                {t.options[key]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Announced politely when a choice is made. */}
      <div aria-live="polite">
        {mood && suggestion && (
          <div key={mood} className="mt-5 animate-fade-up rounded-2xl bg-mint/70 p-4 sm:p-5">
            <p className="leading-relaxed text-teal">{suggestion.text}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href={links.primary[mood]}
                className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-teal px-5 py-2 text-sm font-semibold text-cream transition-colors hover:bg-teal-deep"
              >
                {suggestion.cta}
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
              </Link>
              {extra && (
                <Link href={links.support} className="inline-flex min-h-11 items-center text-sm font-semibold text-teal underline decoration-sage underline-offset-4 hover:decoration-teal">
                  {extra.secondary}
                </Link>
              )}
            </div>
            {extra && (
              <p className="mt-2 text-sm">
                <Link href={links.urgent} className="font-medium text-teal underline decoration-sage underline-offset-4 hover:decoration-teal">
                  {extra.urgent}
                </Link>
              </p>
            )}
            <button
              type="button"
              onClick={() => setMood(null)}
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-teal/80 hover:text-teal"
            >
              <RotateCcw aria-hidden="true" className="size-4" />
              {t.reset}
            </button>
          </div>
        )}
      </div>

      <p className="mt-4 flex items-start gap-2 text-sm text-teal/80">
        <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage-ink" />
        {t.privacy}
      </p>
    </section>
  );
}
