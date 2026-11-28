import type { Locale } from "@/i18n/config";
import type { PhotoId } from "@/content/media";
import { Photo } from "./Photo";

/**
 * Soft photographic backdrop for page intros: the photo sits at the top and fades into the cream
 * page colour, so dark teal text on top keeps the same contrast as before. Decorative only.
 */
export function HeroBackdrop({ photo, locale }: { photo: PhotoId; locale: Locale }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* The mask fades the photo out at its lower edge, so tall pages show no hard line. */}
      <div className="absolute inset-x-0 top-0 h-[min(30rem,100%)] opacity-45 saturate-[0.85] [mask-image:linear-gradient(to_bottom,black_35%,transparent)]">
        <Photo id={photo} locale={locale} sizes="100vw" decorative priority />
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(247_245_239/0.55)_0%,rgb(247_245_239/0.82)_45%,var(--color-cream)_80%)]" />
    </div>
  );
}
