import { Camera, Film } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { photos, videos } from "@/content/media";

/** Credits for every photo and video in the media registry (kept complete automatically). */
export function MediaCredits({ t }: { t: Dictionary["media"] }) {
  const rows = [
    ...Object.values(photos).map((p) => ({ kind: "photo" as const, ...p.credit })),
    ...Object.values(videos).map((v) => ({ kind: "video" as const, ...v.credit })),
  ];
  return (
    <section id="media-credits" aria-labelledby="media-credits-title" className="rounded-3xl border border-sage/25 bg-white/75 p-5 shadow-soft sm:p-8">
      <h2 id="media-credits-title" className="text-2xl font-semibold text-teal ltr:tracking-tight">
        {t.creditsTitle}
      </h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-teal/80">{t.creditsIntro}</p>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {rows.map((r) => {
          const Icon = r.kind === "photo" ? Camera : Film;
          return (
            <li key={r.title} className="flex items-start gap-3 rounded-2xl bg-cream/70 px-4 py-3 text-sm">
              <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sage-ink" />
              <span className="min-w-0">
                <span className="sr-only">{t.kind[r.kind]}: </span>
                <a
                  href={r.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-block min-h-6 break-words py-0.5 font-medium text-teal underline decoration-sage underline-offset-2 hover:decoration-teal"
                >
                  {r.title}
                </a>
                <span className="block text-sage-ink" dir="ltr">
                  {r.author} · {r.license}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
