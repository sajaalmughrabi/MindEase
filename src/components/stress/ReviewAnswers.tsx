"use client";

import type { RefObject } from "react";
import { ArrowRight, PencilLine } from "lucide-react";
import { Button } from "@/components/ui/Button";

export interface ReviewItem {
  question: string;
  answer: string;
}

interface ReviewAnswersProps {
  headingRef: RefObject<HTMLHeadingElement | null>;
  items: ReviewItem[];
  labels: { title: string; description: string; change: string; changeLabel: (question: string) => string; seeSummary: string };
  onChange: (index: number) => void;
  onSubmit: () => void;
}

export function ReviewAnswers({ headingRef, items, labels, onChange, onSubmit }: ReviewAnswersProps) {
  return (
    <div>
      <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold text-teal outline-none focus-visible:outline-2">
        {labels.title}
      </h2>
      <p className="mt-2 text-teal/80">{labels.description}</p>

      <ol className="mt-6 divide-y divide-sage/25 rounded-2xl border border-sage/30 bg-white/80">
        {items.map((item, index) => (
          <li key={item.question} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <p className="text-sm leading-relaxed text-teal/80">
                <span className="font-semibold text-teal">{index + 1}. </span>
                {item.question}
              </p>
              <p className="mt-1 font-semibold text-teal">{item.answer}</p>
            </div>
            <button
              type="button"
              onClick={() => onChange(index)}
              aria-label={labels.changeLabel(item.question)}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-teal/20 px-4 py-2 text-sm font-semibold text-teal transition-colors hover:bg-mint sm:self-center"
            >
              <PencilLine aria-hidden="true" className="size-4" />
              {labels.change}
            </button>
          </li>
        ))}
      </ol>

      <Button className="mt-7" onClick={onSubmit}>
        {labels.seeSummary}
        <ArrowRight aria-hidden="true" className="size-5 rtl:-scale-x-100" />
      </Button>
    </div>
  );
}
