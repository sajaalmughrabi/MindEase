import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizedHref, navItems } from "@/lib/navigation";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { InstallAppButton } from "@/components/pwa/InstallAppButton";

interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="inline-flex py-1 text-cream/75 transition-colors duration-200 hover:text-cream focus-visible:outline-cream"
      >
        {children}
      </Link>
    </li>
  );
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const href = (path: string) => localizedHref(locale, path);
  const sectionLinks = navItems.filter((item) => item.key !== "home" && item.key !== "about");

  return (
    // On phones the floating tab bar sits over the bottom of the page: extend the footer behind it.
    <footer className="mt-auto bg-teal pb-[calc(5.5rem+env(safe-area-inset-bottom))] text-cream lg:pb-0">
      <Container className="grid gap-12 py-14 sm:py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo href={href("")} label={dict.header.homeLabel} tone="light" />
          <p className="mt-5 leading-relaxed text-cream/70">{dict.footer.tagline}</p>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="text-sm font-semibold text-mint ltr:uppercase ltr:tracking-[0.14em]">
            {dict.footer.exploreHeading}
          </h2>
          <ul className="mt-4 space-y-1.5">
            {sectionLinks.map((item) => (
              <FooterLink key={item.key} href={href(item.path)}>
                {dict.nav[item.key]}
              </FooterLink>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-info">
          <h2 id="footer-info" className="text-sm font-semibold text-mint ltr:uppercase ltr:tracking-[0.14em]">
            {dict.footer.infoHeading}
          </h2>
          <ul className="mt-4 space-y-1.5">
            <FooterLink href={href("/about")}>{dict.footer.about}</FooterLink>
            <FooterLink href={href("/about#references")}>{dict.footer.references}</FooterLink>
            <FooterLink href={href("/privacy")}>{dict.footer.privacy}</FooterLink>
            <InstallAppButton labels={dict.pwa} />
          </ul>
        </nav>
      </Container>

      <div className="border-t border-cream/10">
        <Container className="flex flex-col gap-2 py-6 text-sm text-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span dir="ltr">{dict.footer.rights}</span>
          </p>
          <p>{dict.footer.disclaimer}</p>
        </Container>
      </div>
    </footer>
  );
}
