import Image from "next/image";
import type { Locale } from "@/i18n/config";
import { photos, type PhotoId } from "@/content/media";

interface PhotoProps {
  id: PhotoId;
  locale: Locale;
  /** Responsive `sizes` hint so the browser downloads an appropriately small file. */
  sizes: string;
  className?: string;
  /** Load early (hero images above the fold). Everything else is lazy-loaded. */
  priority?: boolean;
  /** Purely decorative here (the surrounding text says it all): empty alt, hidden from AT. */
  decorative?: boolean;
}

/**
 * A registry photo rendered through next/image: responsive srcset, modern formats (AVIF/WebP),
 * lazy loading and a tiny blurred placeholder while it loads. Fills its (relative) parent.
 */
export function Photo({ id, locale, sizes, className = "", priority = false, decorative = false }: PhotoProps) {
  const photo = photos[id];
  return (
    <Image
      src={photo.image}
      alt={decorative ? "" : photo.alt[locale]}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      className={`object-cover ${className}`}
    />
  );
}
