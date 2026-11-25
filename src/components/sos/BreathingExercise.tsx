"use client";

import { useEffect, useId, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { Button } from "@/components/ui/Button";

/** Breathing paces in seconds. Inhale/exhale only — no breath-holding phase by design. */
const PACES = {
  slow: { in: 5, out: 7 },
  steady: { in: 4, out: 6 },
  short: { in: 3, out: 4 },
} as const;

type PaceKey = keyof typeof PACES;
type Phase = "in" | "out";
type Status = "idle" | "running" | "paused";

interface BreathState {
  status: Status;
  phase: Phase;
  /** Whole seconds elapsed in the current phase. */
  elapsed: number;
  cycles: number;
}

const INITIAL: BreathState = { status: "idle", phase: "in", elapsed: 0, cycles: 0 };
const MIN_SCALE = 0.55;
const MAX_SCALE = 1;

export function BreathingExercise({ t }: { t: Dictionary["sos"]["breathing"] }) {
  const [pace, setPace] = useState<PaceKey>("steady");
  const [state, setState] = useState<BreathState>(INITIAL);
  const [stillOverride, setStillOverride] = useState<boolean | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const still = stillOverride ?? prefersReduced;
  const groupName = useId();

  const durations = PACES[pace];
  const phaseLength = durations[state.phase];

  // One tick per second while running. Pausing simply stops the ticks.
  useEffect(() => {
    if (state.status !== "running") return;
    const timer = window.setInterval(() => {
      setState((s) => {
        const length = PACES[pace][s.phase];
        if (s.elapsed + 1 < length) return { ...s, elapsed: s.elapsed + 1 };
        return s.phase === "in"
          ? { ...s, phase: "out", elapsed: 0 }
          : { ...s, phase: "in", elapsed: 0, cycles: s.cycles + 1 };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [state.status, pace]);

  const toggle = () =>
    setState((s) => ({ ...s, status: s.status === "running" ? "paused" : "running" }));
  const reset = () => setState(INITIAL);

  const active = state.status !== "idle";
  const elapsed = Math.min(state.elapsed, phaseLength);
  // Animate toward where the breath should be at the end of the current second.
  // Paused keeps the same target, so the circle holds still instead of jumping back.
  const progress = Math.min((elapsed + 1) / phaseLength, 1);
  const scale = !active
    ? MIN_SCALE
    : state.phase === "in"
      ? MIN_SCALE + (MAX_SCALE - MIN_SCALE) * progress
      : MAX_SCALE - (MAX_SCALE - MIN_SCALE) * progress;

  const phaseLabel = !active ? t.phases.ready : t.phases[state.phase];
  const statusLabel = state.status === "paused" ? t.phases.paused : phaseLabel;
  const secondsLeft = phaseLength - elapsed;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
      {/* Visual indicator */}
      <div className="flex flex-col items-center">
        <div className="relative flex aspect-square w-full max-w-[17rem] items-center justify-center sm:max-w-xs">
          <div aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-dashed border-sage/40" />
          {still ? (
            <div aria-hidden="true" className="absolute inset-[12%] rounded-full bg-mint ring-1 ring-sage/30" />
          ) : (
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-sage/35 transition-transform duration-1000 ease-linear"
              style={{ transform: `scale(${scale})` }}
            />
          )}
          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            <p className="text-xl font-semibold text-teal sm:text-2xl">{statusLabel}</p>
            {active && (
              <p aria-hidden="true" className="mt-1 text-lg tabular-nums text-teal/80">
                {fill(t.secondsLeft, { seconds: secondsLeft })}
              </p>
            )}
          </div>
        </div>

        {still && active && (
          <div aria-hidden="true" className="mt-5 flex gap-1.5" dir="ltr">
            {Array.from({ length: phaseLength }, (_, i) => (
              <span
                key={i}
                className={`h-2 w-6 rounded-full ${i <= elapsed ? "bg-teal" : "bg-sage/30"}`}
              />
            ))}
          </div>
        )}

        {/* Announce phase changes only (not every second) to screen readers. */}
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {statusLabel}
        </p>
        <p className="mt-4 text-sm text-teal/80">{fill(t.cycles, { count: state.cycles })}</p>
      </div>

      {/* Controls */}
      <div className="space-y-7">
        <fieldset>
          <legend className="text-sm font-semibold text-teal">{t.paceLabel}</legend>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {(Object.keys(PACES) as PaceKey[]).map((key) => (
              <label
                key={key}
                className="flex cursor-pointer flex-col rounded-2xl border border-sage/40 bg-white/70 px-4 py-3 transition-colors hover:border-sage has-[:checked]:border-teal has-[:checked]:bg-mint has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-teal"
              >
                <input
                  type="radio"
                  name={groupName}
                  value={key}
                  checked={pace === key}
                  onChange={() => setPace(key)}
                  className="sr-only"
                />
                <span className="font-semibold text-teal">{t.paces[key]}</span>
                <span className="mt-0.5 text-sm text-teal/80">
                  {fill(t.paceDetail, { in: PACES[key].in, out: PACES[key].out })}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={toggle}
            icon={
              state.status === "running" ? (
                <Pause aria-hidden="true" className="size-5" />
              ) : (
                <Play aria-hidden="true" className="size-5" />
              )
            }
          >
            {state.status === "running" ? t.pause : state.status === "paused" ? t.resume : t.start}
          </Button>
          <Button
            variant="secondary"
            onClick={reset}
            disabled={!active && state.cycles === 0}
            icon={<RotateCcw aria-hidden="true" className="size-5" />}
          >
            {t.reset}
          </Button>
        </div>

        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={still}
            onChange={(event) => setStillOverride(event.target.checked)}
            className="mt-1 size-5 shrink-0 cursor-pointer accent-teal"
          />
          <span>
            <span className="font-medium text-teal">{t.calmVisual}</span>
            <span className="mt-0.5 block text-sm text-teal/80">{t.calmVisualHint}</span>
          </span>
        </label>

        <div className="rounded-2xl bg-mint/60 p-5">
          <h3 className="font-semibold text-teal">{t.instructionsTitle}</h3>
          <ol className="mt-3 list-decimal space-y-2 ps-5 leading-relaxed text-teal/80 marker:font-semibold marker:text-sage">
            {t.instructions.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
