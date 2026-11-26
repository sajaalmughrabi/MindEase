import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarClock, CircleCheck, Cookie, Mail, ShieldCheck } from "lucide-react";
import { isLocale, LOCALE_COOKIE, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { fill } from "@/lib/format";
import { localizedHref } from "@/lib/navigation";
import { Container } from "@/components/ui/Container";

/**
 * Date this policy was last reviewed against the implementation.
 * Update it whenever data handling changes (hosting provider, cookies, storage, forms, analytics).
 */
const LAST_UPDATED = "2026-11-25";

function formatDate(locale: Locale, iso: string): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-JO-u-nu-latn" : "en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { privacy } = await getDictionary(locale);
  return {
    title: privacy.meta.title,
    description: privacy.meta.description,
    alternates: { languages: { en: "/en/privacy", ar: "/ar/privacy" } },
  };
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { privacy: t } = await getDictionary(locale);
  const href = (path: string) => localizedHref(locale, path);

  const cell = "border-b border-sage/25 px-4 py-3 align-top text-start";

  return (
    <>
      <section aria-labelledby="privacy-title" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_60%_at_90%_0%,rgb(143_175_157/0.2),transparent_70%)] rtl:-scale-x-100"
        />
        <Container className="relative py-14 sm:py-20">
          <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{t.intro.eyebrow}</p>
          <h1 id="privacy-title" className="mt-3 text-4xl font-semibold leading-tight text-teal sm:text-5xl ltr:tracking-tight">
            {t.intro.title}
          </h1>
          <p className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-teal/80">
            <CalendarClock aria-hidden="true" className="size-4 text-sage" />
            <time dateTime={LAST_UPDATED}>{fill(t.intro.lastUpdated, { date: formatDate(locale, LAST_UPDATED) })}</time>
          </p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-teal/80">{t.intro.description}</p>

          <aside aria-labelledby="glance-title" className="mt-8 max-w-3xl rounded-3xl border border-sage/30 bg-white/70 p-6 shadow-soft">
            <h2 id="glance-title" className="flex items-center gap-2.5 text-lg font-semibold text-teal">
              <ShieldCheck aria-hidden="true" className="size-5 text-sage" />
              {t.glance.title}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {t.glance.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 leading-relaxed text-teal/85">
                  <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sage" />
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </Container>
      </section>

      <Container className="grid gap-12 pb-20 sm:pb-28 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
        <nav aria-labelledby="privacy-toc-title" className="lg:sticky lg:top-24 lg:self-start">
          <h2 id="privacy-toc-title" className="text-sm font-semibold text-teal">
            {t.toc}
          </h2>
          <ol className="mt-3 space-y-0.5">
            {t.sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="block rounded-lg px-3 py-1.5 text-sm text-teal/80 hover:bg-mint hover:text-teal">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 max-w-3xl space-y-12">
          {t.sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`} className="text-2xl font-semibold text-teal ltr:tracking-tight">
                {s.title}
              </h2>
              <div className="mt-4 space-y-4 leading-relaxed text-teal/80">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              {s.list.length > 0 && (
                <ul className="mt-4 list-disc space-y-2 ps-6 leading-relaxed text-teal/80 marker:text-sage">
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}

              {s.id === "storage" && (
                <>
                {/* Small screens: the same information as a stacked list. */}
                <div className="mt-6 rounded-2xl border border-sage/30 bg-white/70 p-4 sm:hidden">
                  <p className="flex items-center gap-2 font-semibold text-teal">
                    <Cookie aria-hidden="true" className="size-4 text-sage" />
                    {t.cookieTable.caption}
                  </p>
                  <dl className="mt-3 space-y-2.5 text-sm">
                    {[
                      [t.cookieTable.name, <span key="n" dir="ltr" className="font-mono">{LOCALE_COOKIE}</span>],
                      [t.cookieTable.purpose, t.cookieTable.row.purpose],
                      [t.cookieTable.set, t.cookieTable.row.set],
                      [t.cookieTable.duration, t.cookieTable.row.duration],
                      [t.cookieTable.value, t.cookieTable.row.value],
                    ].map(([term, desc], i) => (
                      <div key={i}>
                        <dt className="font-semibold text-teal">{term}</dt>
                        <dd className="text-teal/80">{desc}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-sage/30 bg-white/70 sm:block">
                  <table className="w-full border-collapse text-sm">
                    <caption className="px-4 pt-4 text-start font-semibold text-teal">
                      <Cookie aria-hidden="true" className="me-2 inline-block size-4 align-[-2px] text-sage" />
                      {t.cookieTable.caption}
                    </caption>
                    <thead>
                      <tr className="text-teal">
                        <th scope="col" className={`${cell} font-semibold`}>{t.cookieTable.name}</th>
                        <th scope="col" className={`${cell} font-semibold`}>{t.cookieTable.purpose}</th>
                        <th scope="col" className={`${cell} font-semibold`}>{t.cookieTable.set}</th>
                        <th scope="col" className={`${cell} font-semibold`}>{t.cookieTable.duration}</th>
                        <th scope="col" className={`${cell} font-semibold`}>{t.cookieTable.value}</th>
                      </tr>
                    </thead>
                    <tbody className="text-teal/80">
                      <tr>
                        <th scope="row" className={`${cell} font-mono font-medium text-teal`}>
                          <span dir="ltr">{LOCALE_COOKIE}</span>
                        </th>
                        <td className={cell}>{t.cookieTable.row.purpose}</td>
                        <td className={cell}>{t.cookieTable.row.set}</td>
                        <td className={cell}>{t.cookieTable.row.duration}</td>
                        <td className={cell}>{t.cookieTable.row.value}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                </>
              )}

              {s.id === "contact" && (
                <div className="mt-6 rounded-2xl border-2 border-teal/60 bg-white p-5">
                  <h3 className="flex items-center gap-2.5 font-semibold text-teal">
                    <Mail aria-hidden="true" className="size-5 text-sage" />
                    {t.contact.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-teal/80">{t.contact.text}</p>
                </div>
              )}
            </section>
          ))}

          <nav aria-labelledby="privacy-related-title" className="border-t border-sage/25 pt-8">
            <h2 id="privacy-related-title" className="text-sm font-semibold text-teal">
              {t.related.title}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {[
                { to: href("/about"), label: t.related.about },
                { to: href("/about/references"), label: t.related.references },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    href={to}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-teal/20 bg-white/70 px-5 py-2.5 text-sm font-semibold text-teal hover:bg-mint"
                  >
                    {label}
                    <ArrowRight aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>
    </>
  );
}
