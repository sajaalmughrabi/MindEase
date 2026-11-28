import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { videos, type VideoId } from "@/content/media";
import { VideoCard } from "./VideoCard";

interface VideoProps {
  id: VideoId;
  locale: Locale;
  t: Dictionary["media"];
  className?: string;
}

/** A registry video, localized and credited. */
export function Video({ id, locale, t, className }: VideoProps) {
  const v = videos[id];
  return (
    <VideoCard
      className={className}
      src={v.src}
      poster={v.poster}
      title={v.title[locale]}
      description={v.description[locale]}
      durationSeconds={v.durationSeconds}
      creditText={`${v.credit.author}, ${v.credit.license}`}
      creditHref={v.credit.sourceUrl}
      labels={{
        play: t.play,
        duration: t.duration,
        soundNote: t.soundNote,
        loading: t.loading,
        error: t.error,
        credit: t.credit,
      }}
    />
  );
}
