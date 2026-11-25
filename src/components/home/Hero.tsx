import { ArrowRight, Check, LifeBuoy, Wind } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/brand/Logo";

interface HeroProps {
  t: Dictionary["home"]["hero"];
  helpHref: string;
  exploreHref: string;
}

export function Hero({ t, helpHref, exploreHref }: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Soft background wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_55%_at_85%_20%,rgb(143_175_157/0.22),transparent_70%),radial-gradient(45%_45%_at_0%_100%,rgb(231_240_234/0.9),transparent_70%)] rtl:-scale-x-100"
      />

      <Container className="relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:py-28">
        <div>
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-sage/40 bg-white/70 px-4 py-1.5 text-sm font-medium text-teal/80">
            <span aria-hidden="true" className="size-2 rounded-full bg-sage" />
            {t.eyebrow}
          </p>

          <h1
            id="hero-title"
            className="mt-6 animate-fade-up text-4xl font-semibold leading-[1.1] text-teal [animation-delay:80ms] sm:text-5xl lg:text-6xl ltr:tracking-tight rtl:leading-[1.35]"
          >
            {t.title}
          </h1>

          <p className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-teal/80 [animation-delay:160ms] sm:text-xl sm:leading-relaxed">
            {t.description}
          </p>

          <div className="mt-9 flex animate-fade-up flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <ButtonLink href={helpHref} icon={<LifeBuoy aria-hidden="true" className="size-5" />}>
              {t.primaryCta}
            </ButtonLink>
            <ButtonLink
              href={exploreHref}
              variant="secondary"
              icon={
                <ArrowRight
                  aria-hidden="true"
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                />
              }
            >
              {t.secondaryCta}
            </ButtonLink>
          </div>

          <ul className="mt-8 flex animate-fade-up flex-wrap gap-x-6 gap-y-2 text-sm text-teal/80 [animation-delay:320ms]">
            {t.highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-sage" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual caption={t.visualCaption} />
      </Container>
    </section>
  );
}

/** Decorative, slowly "breathing" concentric rings. Purely visual; hidden from assistive tech. */
function HeroVisual({ caption }: { caption: string }) {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[20rem] animate-fade-up [animation-delay:200ms] sm:max-w-sm lg:max-w-md">
      <div className="relative aspect-square">
        <div className="absolute inset-0 rounded-full border border-sage/25 bg-mint/60" />
        <div className="absolute inset-[11%] animate-breathe rounded-full bg-sage/20" />
        <div className="absolute inset-[23%] animate-breathe rounded-full bg-sage/30 [animation-delay:-2s]" />
        <div className="absolute inset-[34%] flex items-center justify-center rounded-full bg-teal shadow-lift">
          <LogoMark className="size-1/2 [&>rect]:fill-transparent" />
        </div>
      </div>

      <div className="absolute -bottom-2 start-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-sage/30 bg-white/90 px-4 py-2 text-sm font-medium text-teal shadow-soft backdrop-blur rtl:translate-x-1/2">
        <Wind className="size-4 text-sage" />
        {caption}
      </div>
    </div>
  );
}
