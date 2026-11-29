import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, IBM_Plex_Sans_Arabic } from "next/font/google";
import { isLocale, localeDirection, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BottomNav } from "@/components/layout/BottomNav";
import { InstallBanner } from "@/components/pwa/InstallBanner";
import { ServiceWorkerRegistrar } from "@/components/pwa/ServiceWorkerRegistrar";
import { localizedHref, tabItems } from "@/lib/navigation";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Read by src/components/pwa/install-store.ts. Static text, no user data. */
const INSTALL_CAPTURE_SCRIPT =
  'addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__mindeaseInstallPrompt=e});';

export const viewport: Viewport = {
  themeColor: "#F7F5EF",
  // Lets the app shell draw edge to edge; safe-area insets keep content clear of notches.
  viewportFit: "cover",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionary(locale);
  return {
    title: { default: dict.meta.title, template: `%s · ${dict.meta.title}` },
    description: dict.meta.description,
    alternates: { languages: Object.fromEntries(locales.map((l) => [l, `/${l}`])) },
    applicationName: "MindEase",
    // iPhone/iPad home-screen app: opens without Safari's address bar. "default" keeps dark
    // status-bar text on a light bar, matching the cream header (content stays below it).
    appleWebApp: { capable: true, title: "MindEase", statusBarStyle: "default" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary(locale);

  return (
    <html
      lang={locale}
      dir={localeDirection[locale]}
      className={`${inter.variable} ${plexArabic.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-cream text-teal">
        {/* Keeps the browser's install offer if it arrives before the app's scripts load. */}
        <script dangerouslySetInnerHTML={{ __html: INSTALL_CAPTURE_SCRIPT }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-teal focus:px-5 focus:py-2.5 focus:text-cream"
        >
          {dict.common.skipToContent}
        </a>
        <SiteHeader locale={locale} dict={dict} />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter locale={locale} dict={dict} />
        <BottomNav
          label={dict.header.tabBar}
          homeHref={localizedHref(locale, "")}
          items={tabItems.map((item) => ({
            key: item.key,
            href: localizedHref(locale, item.path),
            label: dict.header.tabs[item.key],
          }))}
        />
        <InstallBanner labels={dict.pwa} />
        <ServiceWorkerRegistrar locale={locale} />
      </body>
    </html>
  );
}
