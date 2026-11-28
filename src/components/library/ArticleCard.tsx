import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import type { CategoryId } from "@/content/library/types";
import { categoryIcons } from "./categoryIcons";

export interface ArticleCardData {
  slug: string;
  href: string;
  category: CategoryId;
  categoryLabel: string;
  title: string;
  summary: string;
  minutesLabel: string;
  /** Topic photo (decorative: the title and category carry the meaning). */
  image?: StaticImageData;
}

interface ArticleCardProps {
  article: ArticleCardData;
  readLabel: string;
  headingLevel?: "h2" | "h3";
}

/** Whole-card link to an article, with its topic photo. */
export function ArticleCard({ article, readLabel, headingLevel = "h2" }: ArticleCardProps) {
  const Icon = categoryIcons[article.category];
  const Heading = headingLevel;
  return (
    <Link
      href={article.href}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sage/25 bg-white/80 shadow-soft transition-all duration-300 ease-out hover:-translate-y-1 hover:border-sage/50 hover:shadow-lift focus-visible:-translate-y-1 focus-visible:shadow-lift active:scale-[0.99]"
    >
      {article.image && (
        <div className="relative aspect-[16/9] overflow-hidden bg-mint">
          <Image
            src={article.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            placeholder="blur"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-deep/35 to-transparent" />
          <span className="absolute bottom-3 start-3 inline-flex max-w-[85%] items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold text-teal shadow-soft backdrop-blur">
            <Icon aria-hidden="true" className="size-3.5 shrink-0" strokeWidth={2} />
            <span className="truncate">{article.categoryLabel}</span>
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          {!article.image && (
            <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal">
              <Icon aria-hidden="true" className="size-3.5" strokeWidth={2} />
              {article.categoryLabel}
            </span>
          )}
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-sage-ink">
            <Clock aria-hidden="true" className="size-3.5" />
            {article.minutesLabel}
          </span>
        </div>
        <Heading className="mt-2.5 text-lg font-semibold leading-snug text-teal">{article.title}</Heading>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-teal/80">{article.summary}</p>
        <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
          {readLabel}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
