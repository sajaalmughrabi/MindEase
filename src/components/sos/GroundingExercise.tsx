"use client";

import { useEffect, useRef, useState } from "react";
import { Apple, ChevronLeft, ChevronRight, CircleCheck, Ear, Eye, Flower2, Hand, RotateCcw, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { Button } from "@/components/ui/Button";

/** Icons in step order: see, feel, hear, smell, taste. */
const STEP_ICONS: LucideIcon[] = [Eye, Hand, Ear, Flower2, Apple];

export function GroundingExercise({ t }: { t: Dictionary["sos"]["grounding"] }) {
  const total = t.steps.length;
  const [index, setIndex] = useState(0); // `total` means "finished"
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

  const step = done ? null : t.steps[index];
  const Icon = done ? CircleCheck : STEP_ICONS[index % STEP_ICONS.length];
  const shown = Math.min(index + 1, total);

  return (
    <div>
      <p className="rounded-2xl bg-mint/60 px-4 py-3 text-sm text-teal/80">{t.noAnswers}</p>

      {/* Progress */}
      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-teal/80">{fill(t.progress, { current: shown, total })}</p>
        <div aria-hidden="true" className="flex flex-1 justify-end gap-1.5">
          {t.steps.map((s, i) => (
            <span
              key={s.title}
              className={`h-1.5 max-w-10 flex-1 rounded-full transition-colors duration-300 ${
                i < index || done ? "bg-teal" : i === index ? "bg-sage" : "bg-sage/25"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Current step */}
      <div className="mt-5 min-h-56 rounded-3xl border border-sage/30 bg-white/80 p-6 sm:p-8">
        <div className="flex items-start gap-5">
          <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-mint text-teal">
            <Icon aria-hidden="true" className="size-7" strokeWidth={1.6} />
          </span>
          <div>
            <h3
              ref={headingRef}
              tabIndex={-1}
              className="text-xl font-semibold text-teal outline-none focus-visible:outline-2 sm:text-2xl"
            >
              {step ? step.title : t.doneTitle}
            </h3>
            <p className="mt-3 text-lg leading-relaxed text-teal/80">{step ? step.prompt : t.doneText}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-6 flex flex-wrap items-center gap-3">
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
            onClick={() => go(0)}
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
