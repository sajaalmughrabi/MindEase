import { BookOpen, ExternalLink } from "lucide-react";
import type { Source } from "@/content/sources";

interface SourcesText<Id extends string> {
  title: string;
  note: string;
  opensInNewTab: string;
  items: Record<Id, { publisher: string; description: string }>;
}

interface SourcesListProps<Id extends string> {
  t: SourcesText<Id>;
  sources: Source<Id>[];
}

/** Reference list with translated publisher/description and original-language titles. */
export function SourcesList<Id extends string>({ t, sources }: SourcesListProps<Id>) {
  return (
    <section id="sources" aria-labelledby="sources-title">
      <div className="flex items-center gap-3">
        <BookOpen aria-hidden="true" className="size-5 text-sage" />
        <h2 id="sources-title" className="text-lg font-semibold text-teal">
          {t.title}
        </h2>
      </div>
      <p className="mt-2 text-sm text-teal/80">{t.note}</p>
      <ul className={`mt-5 grid gap-3 ${sources.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
        {sources.map((source) => {
          const meta = t.items[source.id];
          return (
            <li key={source.id} className="flex flex-col rounded-2xl border border-sage/25 bg-white/60 p-5">
              <p className="text-xs font-medium text-teal/80">{meta.publisher}</p>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-6 items-start gap-1.5 font-semibold leading-snug text-teal underline decoration-sage/60 underline-offset-4 hover:decoration-teal"
              >
                {/* Official titles keep their original language and direction. */}
                <span lang={source.lang} dir={source.lang === "ar" ? "rtl" : "ltr"}>
                  {source.title}
                </span>
                <ExternalLink aria-hidden="true" className="mt-1 size-3.5 shrink-0" />
                <span className="sr-only">{t.opensInNewTab}</span>
              </a>
              <p className="mt-2 text-sm leading-relaxed text-teal/80">{meta.description}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
