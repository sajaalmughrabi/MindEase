import { Gauge, HeartHandshake, Leaf, LifeBuoy, type LucideIcon } from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localizedHref, navItems, type NavKey } from "@/lib/navigation";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { QuickAccessCard } from "./QuickAccessCard";

type CardKey = keyof Dictionary["home"]["quickAccess"]["cards"];

const cards: { key: CardKey & NavKey; icon: LucideIcon }[] = [
  { key: "sos", icon: LifeBuoy },
  { key: "stressCheck", icon: Gauge },
  { key: "calmHub", icon: Leaf },
  { key: "referral", icon: HeartHandshake },
];

interface QuickAccessProps {
  id: string;
  locale: Locale;
  dict: Dictionary;
}

export function QuickAccess({ id, locale, dict }: QuickAccessProps) {
  const t = dict.home.quickAccess;
  const pathFor = (key: NavKey) => navItems.find((item) => item.key === key)?.path ?? "";

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-20 sm:py-24">
      <Container>
        <SectionHeading id={`${id}-title`} eyebrow={t.eyebrow} title={t.title} description={t.description} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ key, icon }) => (
            <li key={key}>
              <QuickAccessCard
                href={localizedHref(locale, pathFor(key))}
                title={dict.nav[key]}
                description={t.cards[key]}
                actionLabel={t.open}
                icon={icon}
                featured={key === "sos"}
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
