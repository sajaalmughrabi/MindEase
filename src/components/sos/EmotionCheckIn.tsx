"use client";

import { useId, useState } from "react";
import { X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

type Feeling = keyof Dictionary["sos"]["checkIn"]["options"];

/**
 * Reflection prompt only — not an assessment.
 * The selection lives in component state and is never stored, logged, or sent.
 */
export function EmotionCheckIn({ t, urgentHref }: { t: Dictionary["sos"]["checkIn"]; urgentHref: string }) {
  const [feeling, setFeeling] = useState<Feeling | null>(null);
  const name = useId();
  const options = Object.keys(t.options) as Feeling[];

  return (
    <div>
      <fieldset>
        <legend className="text-xl font-semibold text-teal sm:text-2xl">{t.question}</legend>
        <p className="mt-2 text-sm text-teal/80">{t.note}</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {options.map((key) => (
            <label
              key={key}
              className="cursor-pointer rounded-full border border-sage/40 bg-white/70 px-5 py-2.5 font-medium text-teal transition-colors hover:border-sage hover:bg-mint/50 has-[:checked]:border-teal has-[:checked]:bg-teal has-[:checked]:text-cream has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal"
            >
              <input
                type="radio"
                name={name}
                value={key}
                checked={feeling === key}
                onChange={() => setFeeling(key)}
                className="sr-only"
              />
              {t.options[key]}
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite" className="mt-6">
        {feeling && (
          <div className="animate-fade-up rounded-2xl bg-mint/70 p-5">
            <p className="text-lg leading-relaxed text-teal">{t.responses[feeling]}</p>
            <p className="mt-3 text-sm text-teal/80">
              <a href={urgentHref} className="underline decoration-sage underline-offset-4 hover:decoration-teal">
                {t.safetyReminder}
              </a>
            </p>
            <button
              type="button"
              onClick={() => setFeeling(null)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-teal/80 hover:bg-white/70"
            >
              <X aria-hidden="true" className="size-4" />
              {t.clear}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
