import { Footprints, MessageCircleHeart, Users, type LucideIcon } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/ui/Container";

const pointIcons: LucideIcon[] = [Users, Footprints, MessageCircleHeart];

export function WellnessMessage({ t }: { t: Dictionary["home"]["wellness"] }) {
  return (
    <section aria-labelledby="wellness-title" className="py-4 sm:py-8">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-mint px-6 py-14 sm:px-12 sm:py-16 lg:px-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-24 -top-24 size-80 rounded-full border-[28px] border-sage/15"
          />
          <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            <div>
              <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{t.eyebrow}</p>
              <h2
                id="wellness-title"
                className="mt-3 text-3xl font-semibold leading-tight text-teal sm:text-4xl ltr:tracking-tight rtl:leading-snug"
              >
                {t.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-teal/80">{t.body}</p>
            </div>

            <ul className="grid gap-4 self-center">
              {t.points.map((point, index) => {
                const Icon = pointIcons[index % pointIcons.length];
                return (
                  <li key={point.title} className="flex gap-4 rounded-2xl bg-cream/80 p-5 shadow-soft">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-sage">
                      <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                    </span>
                    <div>
                      <h3 className="font-semibold text-teal">{point.title}</h3>
                      <p className="mt-1 leading-relaxed text-teal/80">{point.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
