import type { Metadata } from "next";
import { locale as rootLocale } from "next/root-params";
import { ArrowRight, LifeBuoy } from "lucide-react";
import { defaultLocale, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/lib/navigation";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

async function currentLocale() {
  const value = await rootLocale();
  return value && isLocale(value) ? value : defaultLocale;
}

export async function generateMetadata(): Promise<Metadata> {
  const dict = await getDictionary(await currentLocale());
  return { title: dict.notFound.meta };
}

/** Localized 404 shown inside the site layout (header, footer, language switcher). */
export default async function NotFound() {
  const locale = await currentLocale();
  const { notFound: t } = await getDictionary(locale);

  return (
    <Container className="py-20 sm:py-28">
      <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{t.eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight text-teal sm:text-5xl ltr:tracking-tight">{t.title}</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-teal/80">{t.text}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={localizedHref(locale, "")} icon={<ArrowRight aria-hidden="true" className="size-5 rtl:-scale-x-100" />}>
          {t.home}
        </ButtonLink>
        <ButtonLink
          href={localizedHref(locale, "/sos")}
          variant="secondary"
          icon={<LifeBuoy aria-hidden="true" className="size-5" />}
        >
          {t.urgent}
        </ButtonLink>
      </div>
    </Container>
  );
}
