import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/lib/navigation";
import { Hero } from "@/components/home/Hero";
import { QuickAccess } from "@/components/home/QuickAccess";
import { WellnessMessage } from "@/components/home/WellnessMessage";
import { SafetyNotice } from "@/components/home/SafetyNotice";

const QUICK_ACCESS_ID = "explore";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <>
      <Hero
        t={dict.home.hero}
        helpHref={localizedHref(locale, "/sos")}
        exploreHref={`#${QUICK_ACCESS_ID}`}
      />
      <QuickAccess id={QUICK_ACCESS_ID} locale={locale} dict={dict} />
      <WellnessMessage t={dict.home.wellness} />
      <SafetyNotice t={dict.home.safety} />
    </>
  );
}
