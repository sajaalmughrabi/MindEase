import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anchor, Eye, Footprints, HeartHandshake, Info, Wind } from "lucide-react";
import { Video } from "@/components/media/Video";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/lib/navigation";
import { sosSources } from "@/content/sources";
import { Container } from "@/components/ui/Container";
import { SosIntro } from "@/components/sos/SosIntro";
import { SosSection } from "@/components/sos/SosSection";
import { BreathingExercise } from "@/components/sos/BreathingExercise";
import { GroundingExercise } from "@/components/sos/GroundingExercise";
import { EmotionCheckIn } from "@/components/sos/EmotionCheckIn";
import { NextSteps } from "@/components/sos/NextSteps";
import { UrgentHelp } from "@/components/sos/UrgentHelp";
import { SourcesList } from "@/components/ui/SourcesList";

const IDS = {
  breathing: "breathing",
  grounding: "grounding",
  checkIn: "check-in",
  nextSteps: "next-steps",
  urgent: "urgent-help",
} as const;

export async function generateMetadata({ params }: PageProps<"/[locale]/sos">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { sos } = await getDictionary(locale);
  return {
    title: sos.meta.title,
    description: sos.meta.description,
    alternates: { languages: { en: "/en/sos", ar: "/ar/sos" } },
  };
}

export default async function SosPage({ params }: PageProps<"/[locale]/sos">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { sos, media } = await getDictionary(locale);

  const toc = (Object.keys(IDS) as (keyof typeof IDS)[]).map((key) => ({ id: IDS[key], label: sos.toc[key] }));

  return (
    <>
      <SosIntro t={sos.intro} toc={toc} urgentId={IDS.urgent} locale={locale} />

      <Container className="space-y-8 pb-16 pt-10 sm:space-y-10 sm:pb-24 sm:pt-14">
        <section id={IDS.breathing} aria-labelledby={`${IDS.breathing}-title`} className="reveal">
          <div className="mb-5 flex items-start gap-4">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-teal text-mint shadow-soft">
              <Wind aria-hidden="true" className="size-6" strokeWidth={1.75} />
            </span>
            <div>
              <h2 id={`${IDS.breathing}-title`} className="text-2xl font-semibold text-teal sm:text-3xl ltr:tracking-tight">
                {sos.breathing.title}
              </h2>
              <p className="mt-1.5 max-w-2xl leading-relaxed text-teal/80">{sos.breathing.description}</p>
            </div>
          </div>
          <BreathingExercise t={sos.breathing} titleId={`${IDS.breathing}-title`} />
        </section>

        <div className="grid gap-8 sm:gap-10 lg:grid-cols-2">
          <SosSection
            id={IDS.grounding}
            icon={Anchor}
            title={sos.grounding.title}
            description={sos.grounding.description}
          >
            <GroundingExercise t={sos.grounding} />
          </SosSection>

          <div className="space-y-8 sm:space-y-10">
            <SosSection id={IDS.checkIn} icon={HeartHandshake} title={sos.checkIn.title}>
              <EmotionCheckIn t={sos.checkIn} urgentHref={`#${IDS.urgent}`} />
            </SosSection>

            <section aria-labelledby="sos-video-title" className="reveal">
              <h2 id="sos-video-title" className="flex items-center gap-2 text-xl font-semibold text-teal">
                <Eye aria-hidden="true" className="size-5 text-sage-ink" />
                {sos.video.title}
              </h2>
              <p className="mb-4 mt-1.5 leading-relaxed text-teal/80">{sos.video.description}</p>
              <Video id="calmLake" locale={locale} t={media} />
            </section>
          </div>
        </div>

        <SosSection
          id={IDS.nextSteps}
          icon={Footprints}
          title={sos.nextSteps.title}
          description={sos.nextSteps.description}
        >
          <NextSteps t={sos.nextSteps} referralHref={localizedHref(locale, "/referral")} />
        </SosSection>

        <UrgentHelp id={IDS.urgent} t={sos.urgent} />

        <aside
          aria-labelledby="sos-disclaimer-title"
          className="flex gap-4 rounded-3xl border border-sage/30 bg-mint/50 p-6 sm:p-8"
        >
          <Info aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-teal" />
          <div>
            <h2 id="sos-disclaimer-title" className="font-semibold text-teal">
              {sos.disclaimer.title}
            </h2>
            <p className="mt-2 leading-relaxed text-teal/80">{sos.disclaimer.text}</p>
          </div>
        </aside>

        <SourcesList t={sos.sources} sources={sosSources} />
      </Container>
    </>
  );
}
