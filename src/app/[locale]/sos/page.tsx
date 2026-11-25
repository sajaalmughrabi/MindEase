import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anchor, Footprints, HeartHandshake, Info, Wind } from "lucide-react";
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
  const { sos } = await getDictionary(locale);

  const toc = (Object.keys(IDS) as (keyof typeof IDS)[]).map((key) => ({ id: IDS[key], label: sos.toc[key] }));

  return (
    <>
      <SosIntro t={sos.intro} toc={toc} urgentId={IDS.urgent} />

      <Container className="space-y-8 pb-20 sm:space-y-10 sm:pb-28">
        <SosSection id={IDS.breathing} icon={Wind} title={sos.breathing.title} description={sos.breathing.description}>
          <BreathingExercise t={sos.breathing} />
        </SosSection>

        <div className="grid gap-8 sm:gap-10 lg:grid-cols-2">
          <SosSection
            id={IDS.grounding}
            icon={Anchor}
            title={sos.grounding.title}
            description={sos.grounding.description}
          >
            <GroundingExercise t={sos.grounding} />
          </SosSection>

          <SosSection id={IDS.checkIn} icon={HeartHandshake} title={sos.checkIn.title}>
            <EmotionCheckIn t={sos.checkIn} urgentHref={`#${IDS.urgent}`} />
          </SosSection>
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
