"use client";

import { useId, type FormEvent, type RefObject } from "react";
import { ChevronLeft, ChevronRight, CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface QuestionStepProps {
  headingRef: RefObject<HTMLHeadingElement | null>;
  progressLabel: string;
  current: number;
  /** One entry per question: whether it has an answer. */
  answered: boolean[];
  question: string;
  options: string[];
  selected: number | undefined;
  showError: boolean;
  labels: { previous: string; next: string; required: string };
  onSelect: (value: number) => void;
  onPrevious: (() => void) | null;
  onNext: () => void;
}

export function QuestionStep({
  headingRef,
  progressLabel,
  current,
  answered,
  question,
  options,
  selected,
  showError,
  labels,
  onSelect,
  onPrevious,
  onNext,
}: QuestionStepProps) {
  const name = useId();
  const errorId = useId();
  const headingId = useId();

  const submit = (event: FormEvent) => {
    event.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={submit} noValidate>
      {/* Progress */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-teal/80">{progressLabel}</p>
        <div aria-hidden="true" className="flex flex-1 justify-end gap-1">
          {answered.map((isAnswered, i) => (
            <span
              key={i}
              className={`h-1.5 max-w-8 flex-1 rounded-full ${
                i === current - 1 ? "bg-sage" : isAnswered ? "bg-teal" : "bg-sage/25"
              }`}
            />
          ))}
        </div>
      </div>

      <fieldset
        className="mt-6"
        aria-labelledby={headingId}
        aria-describedby={showError ? errorId : undefined}
      >
        <h2
          id={headingId}
          ref={headingRef}
          tabIndex={-1}
          className="text-xl font-semibold leading-snug text-teal outline-none focus-visible:outline-2 sm:text-2xl"
        >
          {question}
        </h2>

        <div className="mt-6 grid gap-2.5">
          {options.map((label, value) => (
            <label
              key={label}
              className="group flex cursor-pointer items-center gap-4 rounded-2xl border border-sage/35 bg-white/80 px-5 py-4 transition-colors hover:border-sage hover:bg-mint/40 has-[:checked]:border-teal has-[:checked]:bg-mint has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal"
            >
              <input
                type="radio"
                name={name}
                value={value}
                checked={selected === value}
                onChange={() => onSelect(value)}
                className="peer sr-only"
              />
              <span
                aria-hidden="true"
                className="flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-sage/60 peer-checked:border-teal"
              >
                <span className="size-2.5 scale-0 rounded-full bg-teal transition-transform group-has-[:checked]:scale-100" />
              </span>
              <span className="text-base font-medium text-teal">{label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="assertive">
        {showError && (
          <p id={errorId} className="mt-4 flex items-start gap-2 rounded-xl bg-cream px-4 py-3 text-sm font-medium text-teal ring-1 ring-teal/30">
            <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {labels.required}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <Button
          variant="secondary"
          onClick={onPrevious ?? undefined}
          disabled={!onPrevious}
          icon={<ChevronLeft aria-hidden="true" className="size-5 rtl:-scale-x-100" />}
        >
          {labels.previous}
        </Button>
        <Button type="submit">
          {labels.next}
          <ChevronRight aria-hidden="true" className="size-5 rtl:-scale-x-100" />
        </Button>
      </div>
    </form>
  );
}
