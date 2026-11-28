import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizedHref, navItems } from "@/lib/navigation";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MainNav } from "./MainNav";

interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const homeHref = localizedHref(locale, "");
  const items = navItems.map((item) => ({
    key: item.key,
    href: localizedHref(locale, item.path),
    label: dict.nav[item.key],
  }));

  return (
    <header className="sticky top-0 z-40 border-b border-sage/25 bg-cream/85 pt-[env(safe-area-inset-top)] backdrop-blur-md supports-[backdrop-filter]:bg-cream/70">
      <Container className="relative flex h-16 items-center justify-between gap-4 sm:h-18">
        <Logo href={homeHref} label={dict.header.homeLabel} tagline={dict.header.tagline} />
        <div className="flex items-center gap-2 xl:gap-4">
          <MainNav
            items={items}
            homeHref={homeHref}
            labels={{
              nav: dict.common.mainNav,
              mobileNav: dict.header.mobileNav,
              openMenu: dict.header.openMenu,
              closeMenu: dict.header.closeMenu,
            }}
          />
          <LanguageSwitcher locale={locale} label={dict.common.switchLanguage} />
        </div>
      </Container>
    </header>
  );
}
