"use client";

import { useEffect, useRef, useState } from "react";
import { Apple, Check, ChevronLeft, ChevronRight, CircleCheck, Ear, Eye, Flower2, Hand, RotateCcw, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { Button } from "@/components/ui/Button";

/** Icons in step order: see, feel, hear, smell, taste. */
const STEP_ICONS: LucideIcon[] = [Eye, Hand, Ear, Flower2, Apple];

/**
 * 5-4-3-2-1 grounding, one sense at a time. The optional "noticed" circles are a tactile way to
 * keep count (5, then 4, 3, 2, 1); they live only in this component's memory.
 */
export function GroundingExercise({ t }: { t: Dictionary["sos"]["grounding"] }) {
  const total = t.steps.length;
  const [index, setIndex] = useState(0); // `total` means "finished"
  const [noticed, setNoticed] = useState<number[]>(() => Array(total).fill(0));
  const headingRef = useRef<HTMLHeadingElement>(null);
  const userNavigated = useRef(false);
  const done = index >= total;

  // Move focus to the new step heading after the user navigates, so screen readers read it.
  useEffect(() => {
    if (userNavigated.current) headingRef.current?.focus();
  }, [index]);

  const go = (next: number) => {
    userNavigated.current = true;
    setIndex(Math.max(0, Math.min(total, next)));
  };
  const restart = () => {
    setNoticed(Array(total).fill(0));
    go(0);
  };

  const step = done ? null : t.steps[index];
  const Icon = done ? CircleCheck : STEP_ICONS[index % STEP_ICONS.length];
  const shown = Math.min(index + 1, total);
  const target = total - index; // 5, 4, 3, 2, 1
  const count = done ? 0 : noticed[index];

  const toggleMark = (n: number) =>
    setNoticed((list) => list.map((value, i) => (i === index ? (value >= n ? n - 1 : n) : value)));

  return (
    <div>
      <p className="rounded-2xl bg-mint/60 px-4 py-3 text-sm text-teal/80">{t.noAnswers}</p>

      {/* Stepper: one icon per sense. */}
      <div className="mt-6">
        <p className="text-sm font-medium text-teal/80">{fill(t.progress, { current: shown, total })}</p>
        <ol aria-hidden="true" className="mt-3 flex items-center">
          {t.steps.map((s, i) => {
            const StepIcon = STEP_ICONS[i % STEP_ICONS.length];
            const complete = i < index || done;
            const current = i === index && !done;
            return (
              <li key={s.title} className="flex flex-1 items-center last:flex-none">
                <span
                  className={`relative inline-flex size-10 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${
                    complete ? "bg-teal text-cream" : current ? "bg-mint text-teal ring-2 ring-teal" : "bg-white text-teal/45 ring-1 ring-sage/30"
                  }`}
                >
                  {complete ? <Check className="size-4.5" strokeWidth={2.5} /> : <StepIcon className="size-4.5" strokeWidth={1.75} />}
                  {current && <span className="absolute inset-0 animate-ping rounded-full ring-2 ring-sage/50 [animation-duration:2.4s] motion-reduce:hidden" />}
                </span>
                {i < total - 1 && (
                  <span className="mx-1 h-0.5 flex-1 overflow-hidden rounded-full bg-sage/25">
                    <span className={`block h-full bg-teal transition-all duration-700 ${i < index || done ? "w-full" : "w-0"}`} />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Current step */}
      <div key={index} className="mt-5 min-h-60 animate-fade-up rounded-3xl border border-sage/30 bg-white/85 p-5 shadow-soft sm:p-7">
        <div className="flex items-start gap-4 sm:gap-5">
          <span className={`inline-flex size-14 shrink-0 items-center justify-center rounded-2xl ${done ? "bg-teal text-cream" : "bg-mint text-teal"}`}>
            <Icon aria-hidden="true" className="size-7" strokeWidth={1.6} />
          </span>
          <div className="min-w-0">
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="text-xl font-semibold text-teal outline-none focus-visible:outline-2 sm:text-2xl"
            >
              {step ? step.title : t.doneTitle}
            </h3>
            <p className="mt-2 text-base leading-relaxed text-teal/80 sm:text-lg">{step ? step.prompt : t.doneText}</p>
          </div>
        </div>

        {step && (
          <div className="mt-5 border-t border-sage/20 pt-4">
            <p className="text-sm text-teal/80">{t.tapHint}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              {Array.from({ length: target }, (_, i) => {
                const n = i + 1;
                const on = count >= n;
                return (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={on}
                    aria-label={fill(t.mark, { n })}
                    onClick={() => toggleMark(n)}
                    className={`inline-flex size-11 items-center justify-center rounded-full border-2 transition-all duration-300 active:scale-90 ${
                      on ? "border-teal bg-teal text-cream" : "border-sage/50 bg-cream/60 text-transparent hover:border-teal"
                    }`}
                  >
                    <Check aria-hidden="true" className={`size-5 ${on ? "animate-pop" : ""}`} strokeWidth={2.5} />
                  </button>
                );
              })}
              <span aria-live="polite" className="ms-1 text-sm font-medium text-teal/80">
                {fill(t.noticed, { count, total: target })}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        {!done && (
          <>
            <Button
              variant="secondary"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              icon={<ChevronLeft aria-hidden="true" className="size-5 rtl:-scale-x-100" />}
            >
              {t.back}
            </Button>
            <Button onClick={() => go(index + 1)}>
              {index === total - 1 ? t.finish : t.next}
              <ChevronRight aria-hidden="true" className="size-5 rtl:-scale-x-100" />
            </Button>
          </>
        )}
        {(index > 0 || done) && (
          <Button
            variant={done ? "primary" : "secondary"}
            onClick={restart}
            icon={<RotateCcw aria-hidden="true" className="size-5" />}
            className={done ? "" : "sm:ms-auto"}
          >
            {t.restart}
          </Button>
        )}
      </div>
    </div>
  );
}
