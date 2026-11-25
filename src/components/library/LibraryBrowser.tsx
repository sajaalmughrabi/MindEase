"use client";

import { useId, useMemo, useRef, useState } from "react";
import { Search, X } from "lucide-react";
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
  categories: { id: CategoryId; label: string }[];
  labels: {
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

  const reset = () => {
    setQuery("");
    setCategory("all");
  };

  const chip = (active: boolean) =>
    `inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
      active ? "border-teal bg-teal text-cream" : "border-sage/40 bg-white/70 text-teal hover:border-sage hover:bg-mint/60"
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
            className="h-12 w-full rounded-full border border-sage/40 bg-white ps-12 pe-12 text-base text-teal placeholder:text-teal/70 focus:border-teal focus:outline-2 focus:outline-offset-2 focus:outline-teal [&::-webkit-search-cancel-button]:hidden"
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

      {/* Category filters */}
      {/* One scrollable row on small screens, wrapping rows from sm up. */}
      <div
        role="group"
        aria-label={labels.filterLabel}
        className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:thin] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
      >
        <button type="button" aria-pressed={category === "all"} onClick={() => setCategory("all")} className={chip(category === "all")}>
          {labels.all}
        </button>
        {categories.map(({ id, label }) => {
          const Icon = categoryIcons[id];
          return (
            <button key={id} type="button" aria-pressed={category === id} onClick={() => setCategory(id)} className={chip(category === id)}>
              <Icon aria-hidden="true" className="size-4" />
              {label}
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
              <ArticleCard article={article} readLabel={labels.read} />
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
