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
}

interface ArticleCardProps {
  article: ArticleCardData;
  readLabel: string;
  headingLevel?: "h2" | "h3";
}

/** Whole-card link to an article. */
export function ArticleCard({ article, readLabel, headingLevel = "h2" }: ArticleCardProps) {
  const Icon = categoryIcons[article.category];
  const Heading = headingLevel;
  return (
    <Link
      href={article.href}
      className="group flex h-full flex-col rounded-3xl border border-sage/30 bg-white/70 p-6 shadow-soft transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-sage/60 hover:shadow-lift focus-visible:-translate-y-0.5 focus-visible:shadow-lift"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 text-xs font-semibold text-teal">
          <Icon aria-hidden="true" className="size-3.5" strokeWidth={2} />
          {article.categoryLabel}
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-xs text-teal/80">
          <Clock aria-hidden="true" className="size-3.5" />
          {article.minutesLabel}
        </span>
      </div>
      <Heading className="mt-5 text-lg font-semibold leading-snug text-teal">{article.title}</Heading>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-teal/80">{article.summary}</p>
      <span aria-hidden="true" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
        {readLabel}
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
      </span>
    </Link>
  );
}
