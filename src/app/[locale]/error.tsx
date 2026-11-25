"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { LifeBuoy, RotateCcw } from "lucide-react";
import { defaultLocale, isLocale } from "@/i18n/config";
import { errorMessages } from "@/i18n/error-messages";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/** Localized error boundary for pages under a locale. Keeps the header, footer and urgent-help link available. */
export default function LocaleError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale && isLocale(params.locale) ? params.locale : defaultLocale;
  const t = errorMessages[locale];

  return (
    <Container className="py-20 sm:py-28">
      <h1 className="text-4xl font-semibold leading-tight text-teal sm:text-5xl ltr:tracking-tight">{t.title}</h1>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-teal/80">{t.text}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button onClick={reset} icon={<RotateCcw aria-hidden="true" className="size-5" />}>
          {t.retry}
        </Button>
        <Link
          href={`/${locale}`}
          className="inline-flex min-h-12 items-center justify-center rounded-full border border-teal/25 bg-white/60 px-6 py-3 font-semibold text-teal hover:bg-mint"
        >
          {t.home}
        </Link>
        <Link
          href={`/${locale}/sos`}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-teal/25 bg-white/60 px-6 py-3 font-semibold text-teal hover:bg-mint"
        >
          <LifeBuoy aria-hidden="true" className="size-5" />
          {t.urgent}
        </Link>
      </div>
    </Container>
  );
}
