import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/lib/navigation";
import { fill } from "@/lib/format";
import { getLocalizedArticle, type ArticleSlug } from "@/content/library";
import { Container } from "@/components/ui/Container";
import { categoryPhotos, photos } from "@/content/media";
import { HeroBackdrop } from "@/components/media/HeroBackdrop";
import { Greeting } from "@/components/home/dashboard/Greeting";
import { SosCard } from "@/components/home/dashboard/SosCard";
import { MoodCheckIn } from "@/components/home/dashboard/MoodCheckIn";
import { BreathingPreview } from "@/components/home/dashboard/BreathingPreview";
import { DailyReminder } from "@/components/home/dashboard/DailyReminder";
import { ToolList } from "@/components/home/dashboard/ToolList";
import { FeaturedArticles } from "@/components/home/dashboard/FeaturedArticles";
import { WellnessMessage } from "@/components/home/WellnessMessage";
import { SafetyNotice } from "@/components/home/SafetyNotice";

const TOOLKIT_ID = "explore";
const FEATURED: ArticleSlug[] = ["exam-anxiety", "sleep-and-routines", "everyday-stress", "social-support"];

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const href = (path: string) => localizedHref(locale, path);
  const { hero, quickAccess, dashboard: d } = dict.home;

  const featured = FEATURED.map((slug) => {
    const a = getLocalizedArticle(locale, slug);
    return {
      slug,
      href: href(`/calm-hub/${slug}`),
      title: a.content.title,
      summary: a.content.summary,
      categoryLabel: dict.calmHub.categories[a.category],
      minutesLabel: fill(dict.calmHub.card.minutes, { minutes: a.readingMinutes }),
      image: photos[categoryPhotos[a.category]].image,
    };
  });

  const toolPhotos = { stressCheck: "cirrusSky", calmHub: "wadiRum", referral: "meadow" } as const;
  const tools = (["stressCheck", "calmHub", "referral"] as const).map((key) => ({
    key,
    href: href(key === "stressCheck" ? "/stress-check" : key === "calmHub" ? "/calm-hub" : "/referral"),
    title: dict.nav[key],
    description: quickAccess.cards[key],
    image: photos[toolPhotos[key]].image,
  }));

  return (
    <div className="relative isolate overflow-x-clip">
      <HeroBackdrop photo="mistyForest" locale={locale} />
      {/* Soft, slowly drifting background shapes (decorative). */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem]">
        <div className="absolute -start-24 -top-20 size-80 animate-drift rounded-full bg-mint blur-2xl" />
        <div className="absolute -end-20 top-24 size-72 animate-drift rounded-full bg-sage/20 blur-2xl [animation-delay:-6s]" />
      </div>

      <Container className="pb-16 pt-6 sm:pt-10 lg:pb-24 lg:pt-14">
        {/* Welcome + SOS */}
        <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr] lg:items-stretch lg:gap-6">
          <section aria-labelledby="hero-title" className="flex flex-col justify-center py-2 lg:py-6">
            <p className="animate-fade-up text-base font-medium text-sage-ink sm:text-lg">
              <Greeting t={d.greeting} />
            </p>
            <h1
              id="hero-title"
              className="mt-2 animate-fade-up text-[2rem] font-semibold leading-[1.15] text-teal [animation-delay:80ms] sm:text-5xl lg:text-[3.25rem] ltr:tracking-tight rtl:leading-[1.4]"
            >
              {hero.title}
            </h1>
            <p className="mt-3 max-w-xl animate-fade-up text-[0.9375rem] leading-relaxed text-teal/80 [animation-delay:160ms] sm:mt-4 sm:text-lg">
              {hero.description}
            </p>
            <ul className="mt-4 flex animate-fade-up flex-wrap gap-2 [animation-delay:220ms] sm:mt-5">
              {hero.highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5 rounded-full border border-sage/35 bg-white/70 px-2.5 py-1 text-xs text-teal/85 sm:px-3 sm:py-1.5 sm:text-sm">
                  <Check aria-hidden="true" className="size-3.5 text-sage-ink sm:size-4" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href={`#${TOOLKIT_ID}`}
              className="group mt-5 hidden animate-fade-up items-center gap-2 self-start font-semibold text-teal underline decoration-sage underline-offset-4 [animation-delay:260ms] hover:decoration-teal lg:inline-flex"
            >
              {hero.secondaryCta}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </section>

          <SosCard
            className="animate-fade-up [animation-delay:140ms]"
            t={d.sos}
            cta={hero.primaryCta}
            urgentLabel={dict.sos.intro.emergency.link}
            href={href("/sos")}
            urgentHref={href("/sos#urgent-help")}
          />
        </div>

        {/* Check-in + breathing */}
        <div className="mt-5 grid gap-5 lg:mt-6 lg:grid-cols-[1.6fr_1fr] lg:gap-6">
          <div className="animate-fade-up [animation-delay:220ms]">
            <MoodCheckIn
              t={d.mood}
              links={{
                primary: {
                  clear: href("/calm-hub"),
                  bright: href("/calm-hub/self-care-habits"),
                  cloudy: href("/calm-hub/emotional-awareness"),
                  rainy: href("/sos#breathing"),
                  stormy: href("/sos#grounding"),
                },
                support: href("/referral"),
                urgent: href("/sos#urgent-help"),
              }}
            />
          </div>
          <div className="animate-fade-up [animation-delay:300ms]">
            <BreathingPreview t={d.breathing} href={href("/sos#breathing")} />
          </div>
        </div>

        <div className="reveal mt-5 lg:mt-6">
          <DailyReminder t={d.encouragement} />
        </div>

        {/* Toolkit */}
        <section id={TOOLKIT_ID} aria-labelledby="toolkit-title" className="mt-12 sm:mt-16">
          <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{d.tools.eyebrow}</p>
          <h2 id="toolkit-title" className="mb-5 mt-1.5 text-2xl font-semibold text-teal sm:text-3xl ltr:tracking-tight">
            {d.tools.title}
          </h2>
          <ToolList tools={tools} />
        </section>

        {/* Featured reading */}
        <section aria-labelledby="featured-title" className="reveal mt-12 sm:mt-16">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{d.featured.eyebrow}</p>
              <h2 id="featured-title" className="mt-1.5 text-2xl font-semibold text-teal sm:text-3xl ltr:tracking-tight">
                {d.featured.title}
              </h2>
            </div>
            <Link
              href={href("/calm-hub")}
              className="group inline-flex min-h-11 shrink-0 items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-deep"
            >
              {d.featured.all}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </div>
          <FeaturedArticles articles={featured} />
        </section>
      </Container>

      <div className="reveal">
        <WellnessMessage t={dict.home.wellness} />
      </div>
      <SafetyNotice t={dict.home.safety} />
    </div>
  );
}
