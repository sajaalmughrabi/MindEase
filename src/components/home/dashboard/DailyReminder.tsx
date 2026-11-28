"use client";

import { useState, useSyncExternalStore } from "react";
import { Quote, RefreshCw } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";

const subscribe = () => () => {};
const DAY = 24 * 60 * 60 * 1000;

/** Same reminder for everyone on a given calendar day (from the visitor's clock); not personalized. */
function dayNumber(): number {
  const now = new Date();
  return Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / DAY);
}

export function DailyReminder({ t }: { t: Dictionary["home"]["dashboard"]["encouragement"] }) {
  const day = useSyncExternalStore(subscribe, dayNumber, () => 0);
  const [offset, setOffset] = useState(0);
  const count = t.messages.length;
  const index = (((day + offset) % count) + count) % count;

  return (
    <section
      aria-labelledby="daily-reminder-title"
      className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,var(--color-sage)_0%,#a9c3b4_55%,var(--color-mint)_100%)] p-6 sm:p-8"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -end-10 -top-12 size-44 animate-drift rounded-full border-[18px] border-cream/30" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 start-1/3 size-40 rounded-full bg-cream/20" />

      <div className="relative">
        <h2 id="daily-reminder-title" className="flex items-center gap-2 text-sm font-semibold text-teal-deep ltr:uppercase ltr:tracking-[0.14em]">
          <Quote aria-hidden="true" className="size-4 rtl:-scale-x-100" />
          {t.eyebrow}
        </h2>
        <div aria-live="polite" className="mt-3 min-h-[3.5em]">
          <p key={index} className="animate-fade-in text-2xl font-semibold leading-snug text-teal-deep sm:text-3xl ltr:tracking-tight">
            {t.messages[index]}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOffset((o) => o + 1)}
          className="group mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-cream/80 px-4 py-2 text-sm font-semibold text-teal shadow-soft transition-all hover:bg-cream active:scale-95"
        >
          <RefreshCw aria-hidden="true" className="size-4 transition-transform duration-500 group-hover:rotate-180" />
          {t.next}
        </button>
      </div>
    </section>
  );
}
