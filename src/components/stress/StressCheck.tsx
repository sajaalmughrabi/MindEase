"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, Lock, CalendarDays, ArrowRight } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { QUESTIONS, SCALES, isComplete, reflect, type Answers } from "@/lib/stress-check";
import { Button } from "@/components/ui/Button";
import { QuestionStep } from "./QuestionStep";
import { ReviewAnswers } from "./ReviewAnswers";
import { StressResults, type StressHrefs } from "./StressResults";

type Phase = "start" | "question" | "review" | "results";

interface StressCheckProps {
  t: Dictionary["stress"];
  navLabels: { sos: string; calmHub: string; referral: string };
  hrefs: StressHrefs;
}

/** Option labels for a question, in scale order (position = stored value). */
function optionLabels(t: Dictionary["stress"], index: number): string[] {
  const scale = QUESTIONS[index].scale;
  const labels = t.scales[scale] as Record<string, string>;
  return SCALES[scale].map((key) => labels[key]);
}

/**
 * Step-by-step reflection. Answers live only in this component's state:
 * nothing is stored (no localStorage/sessionStorage/cookies) or sent anywhere.
 */
export function StressCheck({ t, navLabels, hrefs }: StressCheckProps) {
  const [phase, setPhase] = useState<Phase>("start");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [showError, setShowError] = useState(false);
  const [returnToReview, setReturnToReview] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);

  // After each user-driven screen change, move focus to the new screen's heading.
  useEffect(() => {
    if (interacted.current) headingRef.current?.focus();
  }, [phase, index]);

  const goTo = (nextPhase: Phase, nextIndex = index) => {
    interacted.current = true;
    setShowError(false);
    setPhase(nextPhase);
    setIndex(nextIndex);
  };

  const total = QUESTIONS.length;
  const question = QUESTIONS[index];

  const next = () => {
    if (answers[question.id] === undefined) {
      setShowError(true);
      return;
    }
    if (returnToReview || index === total - 1) {
      setReturnToReview(false);
      goTo("review");
    } else {
      goTo("question", index + 1);
    }
  };

  const reset = () => {
    setAnswers({});
    setReturnToReview(false);
    goTo("start", 0);
  };

  return (
    <div className="rounded-[2rem] border border-sage/25 bg-white/60 p-6 shadow-soft sm:p-10">
      {phase === "start" && (
        <div>
          <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold text-teal outline-none focus-visible:outline-2">
            {t.start.title}
          </h2>
          <ul className="mt-5 space-y-3 text-teal/80">
            <li className="flex items-start gap-3">
              <CalendarDays aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
              {t.start.period}
            </li>
            <li className="flex items-start gap-3">
              <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
              {t.intro.time}
            </li>
            <li className="flex items-start gap-3">
              <Lock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
              {t.start.privacy}
            </li>
          </ul>
          <Button className="mt-8" onClick={() => goTo("question", 0)}>
            {t.start.button}
            <ArrowRight aria-hidden="true" className="size-5 rtl:-scale-x-100" />
          </Button>
        </div>
      )}

      {phase === "question" && (
        <QuestionStep
          key={question.id}
          headingRef={headingRef}
          progressLabel={fill(t.quiz.progress, { current: index + 1, total })}
          current={index + 1}
          answered={QUESTIONS.map((q) => answers[q.id] !== undefined)}
          question={t.questions[question.id].text}
          options={optionLabels(t, index)}
          selected={answers[question.id]}
          showError={showError}
          labels={{
            previous: t.quiz.previous,
            next: returnToReview ? t.quiz.backToReview : index === total - 1 ? t.quiz.toReview : t.quiz.next,
            required: t.quiz.required,
          }}
          onSelect={(value) => {
            setAnswers((a) => ({ ...a, [question.id]: value }));
            setShowError(false);
          }}
          onPrevious={index > 0 && !returnToReview ? () => goTo("question", index - 1) : null}
          onNext={next}
        />
      )}

      {phase === "review" && (
        <ReviewAnswers
          headingRef={headingRef}
          items={QUESTIONS.map((q, i) => ({
            question: t.questions[q.id].text,
            answer: optionLabels(t, i)[answers[q.id] ?? 0],
          }))}
          labels={{
            title: t.review.title,
            description: t.review.description,
            change: t.review.change,
            changeLabel: (q) => fill(t.review.changeLabel, { question: q }),
            seeSummary: t.review.seeSummary,
          }}
          onChange={(i) => {
            setReturnToReview(true);
            goTo("question", i);
          }}
          onSubmit={() => (isComplete(answers) ? goTo("results") : goTo("question", 0))}
        />
      )}

      {phase === "results" && (
        <StressResults
          headingRef={headingRef}
          reflection={reflect(answers)}
          t={t}
          navLabels={navLabels}
          hrefs={hrefs}
          onChangeAnswers={() => goTo("review")}
          onReset={reset}
        />
      )}
    </div>
  );
}
