"use client";

import { useSyncExternalStore } from "react";
import type { Dictionary } from "@/i18n/dictionaries";

type Part = keyof Dictionary["home"]["dashboard"]["greeting"];

const subscribe = () => () => {};

/** Time of day from the visitor's own clock. Nothing about the visitor is known or stored. */
function partOfDay(): Part {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 18) return "afternoon";
  return "evening";
}

/**
 * A neutral, time-based greeting. The server (and hydration) renders the generic "Welcome",
 * then the client swaps in the time of day, so there is no hydration mismatch.
 */
export function Greeting({ t }: { t: Dictionary["home"]["dashboard"]["greeting"] }) {
  const part = useSyncExternalStore<Part>(subscribe, partOfDay, () => "default");
  return (
    <span key={part} className="animate-fade-in">
      {t[part]}
    </span>
  );
}
