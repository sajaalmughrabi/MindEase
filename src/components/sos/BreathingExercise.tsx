"use client";

import { useEffect, useId, useState } from "react";
import { ChevronDown, Pause, Play, RotateCcw, Wind } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";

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
/** Circumference of the progress ring (r = 47 in a 100×100 viewBox). */
const RING = 2 * Math.PI * 47;

interface BreathingExerciseProps {
  t: Dictionary["sos"]["breathing"];
  /** Section heading id, so the panel can be labelled by its visible title. */
  titleId: string;
}

/**
 * Immersive guided breathing. The orb grows on the in-breath and settles on the out-breath, a
 * ring shows progress through the current phase, and a countdown + words carry the same
 * information for anyone who can't or doesn't want to follow the motion ("still visual").
 */
export function BreathingExercise({ t, titleId }: BreathingExerciseProps) {
  const [pace, setPace] = useState<PaceKey>("steady");
  const [state, setState] = useState<BreathState>(INITIAL);
  const [stillOverride, setStillOverride] = useState<boolean | null>(null);
  const prefersReduced = usePrefersReducedMotion();
  const still = stillOverride ?? prefersReduced;
  const groupName = useId();
  const stillId = useId();
  const stillHintId = useId();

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
  const running = state.status === "running";
  const elapsed = Math.min(state.elapsed, phaseLength);
  // Animate toward where the breath should be at the end of the current second.
  // Paused keeps the same target, so the orb holds still instead of jumping back.
  const progress = Math.min((elapsed + 1) / phaseLength, 1);
  const scale = !active
    ? MIN_SCALE
    : state.phase === "in"
      ? MIN_SCALE + (MAX_SCALE - MIN_SCALE) * progress
      : MAX_SCALE - (MAX_SCALE - MIN_SCALE) * progress;

  const phaseLabel = !active ? t.phases.ready : t.phases[state.phase];
  const statusLabel = state.status === "paused" ? t.phases.paused : phaseLabel;
  const secondsLeft = phaseLength - elapsed;
  const orbStyle = { transform: `scale(${still ? 0.8 : scale})` };

  return (
    <div
      role="group"
      aria-labelledby={titleId}
      className="relative isolate overflow-hidden rounded-[2rem] bg-[radial-gradient(120%_80%_at_50%_0%,#2f5f5a_0%,var(--color-teal)_40%,var(--color-teal-deep)_100%)] px-5 pb-6 pt-8 text-cream shadow-lift sm:px-10 sm:pb-10 sm:pt-10"
    >
      {/* Ambient light (decorative, static). */}
      <div aria-hidden="true" className="pointer-events-none absolute -start-20 -top-24 -z-10 size-72 rounded-full bg-sage/20 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -end-16 -z-10 size-80 rounded-full bg-mint/10 blur-3xl" />

      <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-12">
        {/* Visual */}
        <div className="flex flex-col items-center">
          <div className="relative grid aspect-square w-full max-w-[18rem] place-items-center sm:max-w-[20rem]">
            {/* Progress through the current phase. */}
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90 rtl:scale-x-[-1]">
              <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-cream/15" />
              {active && (
                <circle
                  key={`${state.phase}-${state.cycles}`}
                  cx="50"
                  cy="50"
                  r="47"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray={RING}
                  strokeDashoffset={RING * (1 - progress)}
                  className={`transition-[stroke-dashoffset] duration-1000 ease-linear ${state.phase === "in" ? "text-mint" : "text-sage"}`}
                />
              )}
            </svg>

            {/* The orb: three soft layers that breathe together. */}
            <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-sage/25 blur-xl transition-transform duration-1000 ease-linear" style={orbStyle} />
            <div aria-hidden="true" className="absolute inset-[10%] rounded-full bg-sage/30 transition-transform duration-1000 ease-linear" style={orbStyle} />
            <div
              aria-hidden="true"
              className="absolute inset-[20%] rounded-full bg-[radial-gradient(circle_at_35%_30%,#6f9a87_0%,#4b7a6c_50%,#2f5f5a_100%)] shadow-[0_0_60px_rgb(143_175_157/0.45)] ring-1 ring-mint/40 transition-transform duration-1000 ease-linear"
              style={orbStyle}
            />

            {/* Cream text stays legible over the orb and the dark panel at every orb size. */}
            <div className="relative z-10 flex flex-col items-center px-8 text-center">
              <p key={statusLabel} className="animate-fade-in text-xl font-semibold text-cream drop-shadow-[0_1px_6px_rgb(27_58_56/0.6)] sm:text-2xl">
                {statusLabel}
              </p>
              {active && (
                <p aria-hidden="true" className="mt-1 text-lg font-semibold tabular-nums text-mint">
                  {fill(t.secondsLeft, { seconds: secondsLeft })}
                </p>
              )}
            </div>
          </div>

          {/* Still mode: a step bar replaces the motion. */}
          {still && active && (
            <div aria-hidden="true" className="mt-5 flex gap-1.5" dir="ltr">
              {Array.from({ length: phaseLength }, (_, i) => (
                <span key={i} className={`h-2 w-6 rounded-full ${i <= elapsed ? "bg-mint" : "bg-cream/20"}`} />
              ))}
            </div>
          )}

          {/* Announce phase changes only (not every second) to screen readers. */}
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {statusLabel}
          </p>
          <p className="mt-4 text-sm font-medium text-cream/75">{fill(t.cycles, { count: state.cycles })}</p>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <button
              type="button"
              onClick={toggle}
              className="group inline-flex min-h-14 items-center gap-2.5 rounded-full bg-cream px-8 text-lg font-semibold text-teal shadow-lift transition-all duration-300 hover:bg-white active:scale-[0.97]"
            >
              {running ? (
                <Pause aria-hidden="true" className="size-6 fill-current" />
              ) : (
                <Play aria-hidden="true" className="size-6 fill-current" />
              )}
              {running ? t.pause : state.status === "paused" ? t.resume : t.start}
            </button>
            <button
              type="button"
              onClick={reset}
              disabled={!active && state.cycles === 0}
              className="inline-flex min-h-14 items-center gap-2 rounded-full bg-cream/10 px-6 font-semibold text-cream ring-1 ring-cream/25 transition-all duration-300 hover:bg-cream/20 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-40 disabled:active:scale-100"
            >
              <RotateCcw aria-hidden="true" className="size-5" />
              {t.reset}
            </button>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-mint">{t.paceLabel}</legend>
            <div className="mt-2.5 grid grid-cols-3 gap-1 rounded-2xl bg-teal-deep/50 p-1 ring-1 ring-cream/15">
              {(Object.keys(PACES) as PaceKey[]).map((key) => (
                <label
                  key={key}
                  className="flex cursor-pointer flex-col items-center rounded-xl px-1 py-2.5 text-center transition-colors duration-300 hover:bg-cream/10 has-[:checked]:bg-cream has-[:checked]:text-teal has-[:checked]:shadow-soft has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cream"
                >
                  <input
                    type="radio"
                    name={groupName}
                    value={key}
                    checked={pace === key}
                    onChange={() => setPace(key)}
                    className="sr-only"
                  />
                  <span className="text-sm font-semibold">{t.paces[key]}</span>
                  <span className="mt-0.5 text-[0.6875rem] leading-tight opacity-80 sm:text-xs">
                    {fill(t.paceDetail, { in: PACES[key].in, out: PACES[key].out })}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {/*
            One <label> names the switch: its visible text is the accessible name ("Still visual
            (no movement)"); the drawn track is aria-hidden so it adds nothing to the name, and the
            hint is linked as the description.
          */}
          <div>
            <input
              id={stillId}
              type="checkbox"
              role="switch"
              checked={still}
              aria-describedby={stillHintId}
              onChange={(event) => setStillOverride(event.target.checked)}
              className="peer sr-only"
            />
            <label
              htmlFor={stillId}
              className="flex cursor-pointer items-start gap-3 rounded-xl peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-cream"
            >
              <span
                aria-hidden="true"
                className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 rounded-full ring-1 ring-cream/25 transition-colors ${still ? "bg-mint" : "bg-cream/20"}`}
              >
                <span className={`absolute top-0.5 size-5 rounded-full shadow transition-all duration-300 ${still ? "start-[1.375rem] bg-teal" : "start-0.5 bg-cream"}`} />
              </span>
              <span className="font-medium text-cream">{t.calmVisual}</span>
            </label>
            <p id={stillHintId} className="ms-14 mt-0.5 text-sm text-cream/75">
              {t.calmVisualHint}
            </p>
          </div>

          {/* Open by default: it carries the safety guidance (no breath-holding; stop if dizzy). */}
          <details open className="group rounded-2xl bg-cream/8 ring-1 ring-cream/15 open:bg-cream/10">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-semibold text-cream [&::-webkit-details-marker]:hidden">
              <span className="inline-flex items-center gap-2">
                <Wind aria-hidden="true" className="size-4 text-mint" />
                {t.instructionsTitle}
              </span>
              <ChevronDown aria-hidden="true" className="size-5 transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <ol className="list-decimal space-y-2 px-4 pb-4 ps-9 leading-relaxed text-cream/85 marker:font-semibold marker:text-mint">
              {t.instructions.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </div>
  );
}
