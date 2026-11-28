"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LoaderCircle, Play, VolumeX } from "lucide-react";

export interface VideoCardLabels {
  /** e.g. "Play video: {title}" */
  play: string;
  /** e.g. "{seconds} s" */
  duration: string;
  /** Shown under the player: starts muted, no narration. */
  soundNote: string;
  loading: string;
  error: string;
  credit: string;
}

interface VideoCardProps {
  src: string;
  poster: string;
  title: string;
  description: string;
  durationSeconds: number;
  creditText: string;
  creditHref: string;
  labels: VideoCardLabels;
  className?: string;
}

function fillTemplate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

/**
 * Reusable video card. Nothing downloads or plays until the visitor presses Play (preload
 * "none", no autoplay), and playback starts muted: sound is one tap away in the native
 * controls. Native controls keep keyboard, screen-reader and fullscreen support.
 */
export function VideoCard({ src, poster, title, description, durationSeconds, creditText, creditHref, labels, className = "" }: VideoCardProps) {
  const [started, setStarted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleId = useId();

  const start = () => {
    setStarted(true);
    setLoading(true);
  };

  // The <video> mounts once Play is pressed; start it then and move focus to its controls.
  useEffect(() => {
    if (!started) return;
    const video = videoRef.current;
    if (!video) return;
    video.focus();
    video.play().catch(() => setLoading(false));
  }, [started]);

  return (
    <figure aria-labelledby={titleId} className={`overflow-hidden rounded-3xl border border-sage/25 bg-white/80 shadow-soft ${className}`}>
      <div className="relative aspect-video bg-teal-deep">
        {started ? (
          <>
            <video
              ref={videoRef}
              className="size-full object-cover"
              poster={poster}
              controls
              muted
              playsInline
              preload="none"
              aria-labelledby={titleId}
              onWaiting={() => setLoading(true)}
              onPlaying={() => setLoading(false)}
              onCanPlay={() => setLoading(false)}
              onError={() => {
                setLoading(false);
                setFailed(true);
              }}
            >
              <source src={src} type="video/webm" />
            </video>
            {loading && !failed && (
              <span role="status" className="pointer-events-none absolute inset-0 grid place-items-center bg-teal-deep/30">
                <LoaderCircle aria-hidden="true" className="size-9 animate-spin text-cream" />
                <span className="sr-only">{labels.loading}</span>
              </span>
            )}
            {failed && (
              <p role="status" className="absolute inset-x-3 bottom-3 rounded-xl bg-cream/95 px-3 py-2 text-sm text-teal">
                {labels.error}
              </p>
            )}
          </>
        ) : (
          <button
            type="button"
            onClick={start}
            aria-label={fillTemplate(labels.play, { title })}
            className="group absolute inset-0 size-full"
          >
            {/* Poster is a plain image here: nothing from the video is fetched before Play. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt="" loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-deep/60 via-transparent to-transparent" />
            <span
              aria-hidden="true"
              className="absolute start-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cream/90 text-teal shadow-lift backdrop-blur transition-transform duration-300 group-hover:scale-105 group-active:scale-95 rtl:translate-x-1/2"
            >
              <Play className="size-7 translate-x-0.5 fill-current" />
            </span>
            <span aria-hidden="true" className="absolute bottom-3 end-3 rounded-full bg-teal-deep/70 px-2.5 py-1 text-xs font-semibold text-cream backdrop-blur">
              {fillTemplate(labels.duration, { seconds: durationSeconds })}
            </span>
          </button>
        )}
      </div>
      <figcaption className="p-4 sm:p-5">
        <p id={titleId} className="font-semibold text-teal">
          {title}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-teal/80">{description}</p>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-teal/80">
          <VolumeX aria-hidden="true" className="size-3.5 shrink-0" />
          {labels.soundNote}
        </p>
        <p className="mt-0.5 text-xs text-sage-ink">
          {labels.credit}{" "}
          {/* Min 24px tall hit area (WCAG 2.5.8) without changing the text size. */}
          <a href={creditHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-6 items-center underline decoration-sage underline-offset-2 hover:text-teal">
            {creditText}
          </a>
        </p>
      </figcaption>
    </figure>
  );
}
