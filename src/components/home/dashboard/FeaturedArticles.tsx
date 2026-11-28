import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { Clock } from "lucide-react";

export interface FeaturedArticle {
  slug: string;
  href: string;
  title: string;
  summary: string;
  categoryLabel: string;
  minutesLabel: string;
  /** Topic photo (decorative: the card's text carries the meaning). */
  image: StaticImageData;
}

/**
 * Photo cards for Calm & Culture Hub articles: a swipeable, snapping rail on phones and tablets,
 * a four-column grid on desktop. Native horizontal scrolling follows the page direction in RTL.
 */
export function FeaturedArticles({ articles }: { articles: FeaturedArticle[] }) {
  return (
    <ul className="scrollbar-none -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0">
      {articles.map((a) => (
        <li key={a.slug} className="w-[78%] max-w-xs shrink-0 snap-start sm:w-[44%] lg:w-auto lg:max-w-none">
          <Link
            href={a.href}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sage/25 bg-white/80 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift active:scale-[0.99]"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-mint">
              <Image
                src={a.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 270px, 300px"
                placeholder="blur"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute start-3 top-3 max-w-[85%] truncate rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-teal shadow-soft backdrop-blur">
                {a.categoryLabel}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4 sm:p-5">
              <h3 className="font-semibold leading-snug text-teal">{a.title}</h3>
              <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-teal/80">{a.summary}</p>
              <p className="mt-auto flex items-center gap-1.5 pt-4 text-xs font-medium text-sage-ink">
                <Clock aria-hidden="true" className="size-3.5" />
                {a.minutesLabel}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
