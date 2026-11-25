import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Accessibility,
  ArrowRight,
  BookOpen,
  CircleAlert,
  Eye,
  Gauge,
  GraduationCap,
  HeartHandshake,
  Languages,
  LifeBuoy,
  Lock,
  MessageCircleHeart,
  ShieldCheck,
  Target,
  type LucideIcon,
} from "lucide-react";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { localizedHref } from "@/lib/navigation";
import { references } from "@/content/references";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/brand/Logo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { about } = await getDictionary(locale);
  return {
    title: about.meta.title,
    description: about.meta.description,
    alternates: { languages: { en: "/en/about", ar: "/ar/about" } },
  };
}

const PRINCIPLE_ICONS: LucideIcon[] = [Accessibility, Languages, Lock, MessageCircleHeart, ShieldCheck];

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-2xl font-semibold text-teal sm:text-3xl ltr:tracking-tight">
      {children}
    </h2>
  );
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const t = dict.about;
  const href = (path: string) => localizedHref(locale, path);

  const tocIds = ["overview", "problem", "mission", "objectives", "audience", "features", "principles", "limitations", "academic", "references"] as const;

  const features: { key: keyof typeof t.features.items; path: string; icon: LucideIcon; title: string }[] = [
    { key: "sos", path: "/sos", icon: LifeBuoy, title: dict.nav.sos },
    { key: "stressCheck", path: "/stress-check", icon: Gauge, title: dict.nav.stressCheck },
    { key: "calmHub", path: "/calm-hub", icon: BookOpen, title: dict.nav.calmHub },
    { key: "referral", path: "/referral", icon: HeartHandshake, title: dict.nav.referral },
  ];

  const prose = "max-w-3xl leading-relaxed text-teal/80";

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="about-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_90%_0%,rgb(143_175_157/0.2),transparent_70%)] rtl:-scale-x-100"
        />
        <Container className="relative py-14 sm:py-20">
          <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{t.hero.eyebrow}</p>
          <div className="mt-4 flex items-center gap-4">
            <LogoMark className="size-14 shrink-0" />
            <h1
              id="about-title"
              className="text-4xl font-semibold leading-tight text-teal sm:text-5xl ltr:tracking-tight rtl:leading-snug"
            >
              {t.hero.tagline}
            </h1>
          </div>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-teal/80">{t.hero.description}</p>
        </Container>
      </section>

      <Container className="grid gap-12 pb-20 sm:pb-28 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
        {/* Contents */}
        <nav aria-labelledby="about-toc-title" className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="about-toc-title" className="text-sm font-semibold text-teal">
            {t.toc.label}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-0.5">
            {tocIds.map((id) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className="inline-flex rounded-full border border-sage/40 bg-white/60 px-3 py-1.5 text-sm text-teal/80 hover:bg-mint hover:text-teal lg:flex lg:rounded-lg lg:border-0 lg:bg-transparent lg:px-3"
                >
                  {t.toc[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-16">
          <section id="overview" aria-labelledby="overview-title">
            <SectionHeading id="overview-title">{t.overview.title}</SectionHeading>
            <div className={`mt-4 space-y-4 text-lg ${prose}`}>
              {t.overview.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section id="problem" aria-labelledby="problem-title">
            <SectionHeading id="problem-title">{t.problem.title}</SectionHeading>
            <p className={`mt-4 ${prose}`}>{t.problem.intro}</p>
            <ul className={`mt-4 list-disc space-y-2 ps-6 marker:text-sage ${prose}`}>
              {t.problem.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="mt-5 max-w-3xl rounded-2xl bg-mint/60 px-4 py-3 text-sm leading-relaxed text-teal/80">{t.problem.note}</p>
          </section>

          <section id="mission" aria-labelledby="mission-title">
            <SectionHeading id="mission-title">{t.mission.title}</SectionHeading>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {[
                { icon: Eye, label: t.mission.visionLabel, text: t.mission.vision },
                { icon: Target, label: t.mission.missionLabel, text: t.mission.mission },
              ].map(({ icon: Icon, label, text }) => (
                <div key={label} className="rounded-3xl border border-sage/30 bg-white/70 p-6">
                  <h3 className="flex items-center gap-2.5 font-semibold text-teal">
                    <Icon aria-hidden="true" className="size-5 text-sage" />
                    {label}
                  </h3>
                  <p className="mt-2 leading-relaxed text-teal/80">{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="objectives" aria-labelledby="objectives-title">
            <SectionHeading id="objectives-title">{t.objectives.title}</SectionHeading>
            <ol className="mt-5 grid gap-3 sm:grid-cols-2">
              {t.objectives.items.map((item, i) => (
                <li key={item} className="flex gap-3 rounded-2xl bg-mint/60 p-4">
                  <span
                    aria-hidden="true"
                    className="flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-teal"
                  >
                    {i + 1}
                  </span>
                  <span className="leading-relaxed text-teal/85">{item}</span>
                </li>
              ))}
            </ol>
          </section>

          <section id="audience" aria-labelledby="audience-title">
            <SectionHeading id="audience-title">{t.audience.title}</SectionHeading>
            <p className={`mt-4 ${prose}`}>{t.audience.text}</p>
          </section>

          <section id="features" aria-labelledby="features-title">
            <SectionHeading id="features-title">{t.features.title}</SectionHeading>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {features.map(({ key, path, icon: Icon, title }) => (
                <li key={key} className="flex flex-col rounded-3xl border border-sage/30 bg-white/70 p-6">
                  <span className="inline-flex size-11 items-center justify-center rounded-2xl bg-mint text-teal">
                    <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-teal">{title}</h3>
                  <p className="mt-1.5 flex-1 leading-relaxed text-teal/80">{t.features.items[key].text}</p>
                  <Link
                    href={href(path)}
                    className="mt-4 inline-flex min-h-6 items-center gap-1.5 self-start text-sm font-semibold text-teal underline decoration-sage underline-offset-4 hover:decoration-teal"
                  >
                    {t.features.items[key].link}
                    <ArrowRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section id="principles" aria-labelledby="principles-title">
            <SectionHeading id="principles-title">{t.principles.title}</SectionHeading>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {t.principles.items.map((item, i) => {
                const Icon = PRINCIPLE_ICONS[i % PRINCIPLE_ICONS.length];
                return (
                  <li key={item.title} className="flex gap-3 rounded-2xl border border-sage/25 bg-white/60 p-5">
                    <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
                    <div>
                      <h3 className="font-semibold text-teal">{item.title}</h3>
                      <p className="mt-1 text-[0.95rem] leading-relaxed text-teal/80">{item.text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </section>

          <section id="limitations" aria-labelledby="limitations-title" className="rounded-3xl border-2 border-teal/70 bg-white p-6 sm:p-8">
            <h2 id="limitations-title" className="flex items-center gap-3 text-2xl font-semibold text-teal sm:text-3xl">
              <CircleAlert aria-hidden="true" className="size-6 text-teal" />
              {t.limitations.title}
            </h2>
            <ul className="mt-5 list-disc space-y-2 ps-6 leading-relaxed text-teal/85 marker:text-teal">
              {t.limitations.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section id="academic" aria-labelledby="academic-title">
            <h2 id="academic-title" className="flex items-center gap-3 text-2xl font-semibold text-teal sm:text-3xl">
              <GraduationCap aria-hidden="true" className="size-6 text-sage" />
              {t.academic.title}
            </h2>
            <div className={`mt-4 space-y-4 ${prose}`}>
              {t.academic.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <p className="mt-5 max-w-3xl rounded-2xl bg-mint/60 px-4 py-3 text-sm font-medium leading-relaxed text-teal">
              {t.academic.disclaimer}
            </p>
          </section>

          <section id="references" aria-labelledby="references-title" className="rounded-3xl bg-teal p-6 text-cream sm:p-8">
            <h2 id="references-title" className="flex items-center gap-3 text-2xl font-semibold">
              <BookOpen aria-hidden="true" className="size-6 text-mint" />
              {t.referencesTeaser.title}
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-cream/85">{t.referencesTeaser.text}</p>
            <Link
              href={href("/about/references")}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-cream px-5 py-2.5 text-sm font-semibold text-teal hover:bg-mint focus-visible:outline-cream"
            >
              {fill(t.referencesTeaser.link, { count: references.length })}
              <ArrowRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
            </Link>
          </section>
        </div>
      </Container>
    </>
  );
}
