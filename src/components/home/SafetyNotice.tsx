import { ShieldCheck, TriangleAlert } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/ui/Container";

export function SafetyNotice({ t }: { t: Dictionary["home"]["safety"] }) {
  return (
    <section aria-labelledby="safety-title" className="py-20 sm:py-24">
      <Container>
        <div className="mx-auto flex max-w-4xl flex-col gap-6 rounded-3xl border border-teal/15 bg-white/70 p-6 shadow-soft sm:flex-row sm:p-8">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-teal text-mint">
            <ShieldCheck aria-hidden="true" className="size-6" strokeWidth={1.75} />
          </span>
          <div>
            <h2 id="safety-title" className="text-xl font-semibold text-teal">
              {t.title}
            </h2>
            <p className="mt-2 leading-relaxed text-teal/80">{t.body}</p>
            <p className="mt-4 flex items-start gap-2.5 rounded-2xl bg-mint/70 px-4 py-3 font-medium text-teal">
              <TriangleAlert aria-hidden="true" className="mt-1 size-4 shrink-0" />
              <span>{t.emergency}</span>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
