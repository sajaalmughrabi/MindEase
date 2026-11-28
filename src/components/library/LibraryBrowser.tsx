"use client";

import Image, { type StaticImageData } from "next/image";
import { useId, useMemo, useRef, useState } from "react";
import { Check, LayoutGrid, Search, X } from "lucide-react";
import type { CategoryId } from "@/content/library/types";
import { matchesQuery, normalizeForSearch } from "@/lib/search";
import { plural, type PluralForms } from "@/lib/plural";
import { ArticleCard, type ArticleCardData } from "./ArticleCard";
import { categoryIcons } from "./categoryIcons";

export interface BrowserArticle extends ArticleCardData {
  keywords: string[];
}

interface LibraryBrowserProps {
  locale: string;
  articles: BrowserArticle[];
  categories: { id: CategoryId; label: string; image: StaticImageData }[];
  labels: {
    topicsTitle: string;
    searchLabel: string;
    searchPlaceholder: string;
    clearSearch: string;
    filterLabel: string;
    all: string;
    results: PluralForms;
    emptyTitle: string;
    emptyText: string;
    reset: string;
    read: string;
  };
}

function SelectedMark() {
  return (
    <span aria-hidden="true" className="absolute end-2 top-2 inline-flex size-6 animate-pop items-center justify-center rounded-full bg-cream text-teal shadow-soft">
      <Check className="size-4" strokeWidth={3} />
    </span>
  );
}

/**
 * Category filter + search over title, summary, keywords, and category name.
 * State is in memory only; nothing is stored or sent.
 */
export function LibraryBrowser({ locale, articles, categories, labels }: LibraryBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const inputId = useId();
  const resultsId = useId();
  const inputRef = useRef<HTMLInputElement>(null);

  const indexed = useMemo(
    () =>
      articles.map((a) => ({
        article: a,
        haystack: normalizeForSearch([a.title, a.summary, a.categoryLabel, ...a.keywords].join(" ")),
      })),
    [articles],
  );

  const normalizedQuery = normalizeForSearch(query);
  const visible = indexed
    .filter(({ article, haystack }) => (category === "all" || article.category === category) && matchesQuery(haystack, normalizedQuery))
    .map(({ article }) => article);

  // Select a topic and bring its tile fully into view inside the rail (no page jump).
  const choose = (next: CategoryId | "all", tileEl: HTMLElement) => {
    setCategory(next);
    tileEl.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  const reset = () => {
    setQuery("");
    setCategory("all");
  };

  const tile = (active: boolean) =>
    `group relative isolate flex h-24 w-36 shrink-0 snap-start flex-col overflow-hidden rounded-2xl p-3 shadow-soft transition-all duration-300 active:scale-95 lg:w-auto ${
      active ? "ring-3 ring-teal ring-offset-2 ring-offset-cream" : "hover:-translate-y-0.5 hover:shadow-lift"
    }`;

  return (
    <div>
      {/* Search */}
      <div role="search" className="max-w-xl">
        <label htmlFor={inputId} className="text-sm font-semibold text-teal">
          {labels.searchLabel}
        </label>
        <div className="relative mt-2">
          <Search aria-hidden="true" className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-sage" />
          <input
            ref={inputRef}
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-controls={resultsId}
            autoComplete="off"
            className="h-12 w-full rounded-full border border-sage/40 bg-white ps-12 pe-12 text-base text-teal placeholder:text-teal/80 focus:border-teal focus:outline-2 focus:outline-offset-2 focus:outline-teal [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                // The button disappears once the query is empty; keep keyboard focus in the search box.
                inputRef.current?.focus();
              }}
              aria-label={labels.clearSearch}
              className="absolute end-2 top-1/2 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full text-teal/80 hover:bg-mint"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
      </div>

      {/* Topic filters: photo tiles in a swipeable rail (scrollbar hidden, still scrollable by
          touch, trackpad and keyboard focus); a grid on large screens. */}
      <h3 className="mt-8 text-sm font-semibold text-teal">{labels.topicsTitle}</h3>
      <div
        role="group"
        aria-label={labels.filterLabel}
        className="scrollbar-none -mx-4 mt-3 flex snap-x gap-2.5 overflow-x-auto scroll-px-4 px-4 pb-1 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-9 lg:overflow-visible lg:px-0"
      >
        <button type="button" aria-pressed={category === "all"} onClick={(e) => choose("all", e.currentTarget)} className={tile(category === "all")}>
          <span aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(120%_100%_at_0%_0%,#3a6b66,var(--color-teal-deep))]" />
          <LayoutGrid aria-hidden="true" className="absolute start-3 top-3 size-5 text-mint" />
          <span className="relative mt-auto line-clamp-2 text-start text-xs font-semibold leading-snug text-cream">{labels.all}</span>
          {category === "all" && <SelectedMark />}
        </button>
        {categories.map(({ id, label, image }) => {
          const Icon = categoryIcons[id];
          const selected = category === id;
          return (
            <button key={id} type="button" aria-pressed={selected} onClick={(e) => choose(id, e.currentTarget)} className={tile(selected)}>
              <Image src={image} alt="" fill sizes="144px" placeholder="blur" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-deep/90 via-teal-deep/35 to-transparent" />
              <Icon aria-hidden="true" className="absolute start-3 top-3 size-5 text-cream drop-shadow" />
              <span className="relative mt-auto line-clamp-2 text-start text-xs font-semibold leading-snug text-cream">{label}</span>
              {selected && <SelectedMark />}
            </button>
          );
        })}
      </div>

      <p id={resultsId} aria-live="polite" className="mt-6 text-sm font-medium text-teal/80">
        {plural(locale, labels.results, visible.length)}
      </p>

      {visible.length > 0 ? (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} readLabel={labels.read} headingLevel="h3" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-3xl border border-dashed border-sage/50 bg-white/50 p-8 text-center">
          <p className="text-lg font-semibold text-teal">{labels.emptyTitle}</p>
          <p className="mt-2 text-teal/80">{labels.emptyText}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-5 inline-flex min-h-11 items-center rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-cream hover:bg-teal-deep"
          >
            {labels.reset}
          </button>
        </div>
      )}
    </div>
  );
}
