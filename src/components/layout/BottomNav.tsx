"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gauge, HeartHandshake, House, Leaf, LifeBuoy, type LucideIcon } from "lucide-react";

export type TabKey = "home" | "calmHub" | "sos" | "stressCheck" | "referral";

export interface BottomNavItem {
  key: TabKey;
  href: string;
  label: string;
}

interface BottomNavProps {
  items: BottomNavItem[];
  homeHref: string;
  label: string;
}

const icons: Record<TabKey, LucideIcon> = {
  home: House,
  calmHub: Leaf,
  sos: LifeBuoy,
  stressCheck: Gauge,
  referral: HeartHandshake,
};

function isActive(pathname: string, href: string, homeHref: string) {
  if (href === homeHref) return pathname === homeHref;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * App-style tab bar for phones and small tablets (hidden from `lg`, where the header nav takes
 * over). It floats above the page, clears the home indicator via the safe-area inset, and
 * follows the document direction, so the order mirrors automatically in Arabic.
 */
export function BottomNav({ items, homeHref, label }: BottomNavProps) {
  const pathname = usePathname() ?? homeHref;

  return (
    <nav
      aria-label={label}
      className="print-hidden fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5 items-end rounded-[1.75rem] border border-sage/25 bg-cream/95 px-1.5 shadow-lift backdrop-blur-xl supports-[backdrop-filter]:bg-cream/90">
        {items.map((item) => {
          const active = isActive(pathname, item.href, homeHref);
          const Icon = icons[item.key];
          const isSos = item.key === "sos";

          return (
            <li key={item.key} className="flex justify-center">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="group flex min-h-16 w-full flex-col items-center justify-center gap-0.5 rounded-2xl px-0.5 pb-1.5 pt-2 text-center outline-offset-[-4px] transition-transform duration-200 active:scale-95"
              >
                {isSos ? (
                  // SOS is always raised; when it is the current page it gains a sage halo ring
                  // and a filled icon, so "you are here" never depends on a subtle shade change.
                  <span
                    aria-hidden="true"
                    className={`-mt-6 inline-flex size-13 items-center justify-center rounded-full border-4 border-cream shadow-lift transition-all duration-300 ${
                      active
                        ? "bg-teal-deep text-mint outline-3 outline-offset-1 outline-sage"
                        : "bg-teal text-cream group-hover:bg-teal-deep"
                    }`}
                  >
                    <Icon className={`size-6 ${active ? "animate-pop fill-mint/25" : ""}`} strokeWidth={active ? 2.5 : 2} />
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-8 w-14 items-center justify-center rounded-full transition-all duration-300 ${
                      active ? "bg-teal text-cream shadow-soft" : "text-teal/75 group-hover:bg-mint group-hover:text-teal"
                    }`}
                  >
                    <Icon className={`size-5 ${active ? "animate-pop" : ""}`} strokeWidth={active ? 2.25 : 1.75} />
                  </span>
                )}
                <span
                  className={`max-w-full truncate text-[0.6875rem] leading-tight transition-colors duration-300 ${
                    active ? "font-bold text-teal-deep" : "font-medium text-teal/85"
                  }`}
                >
                  {item.label}
                </span>
                {/* "You are here" dot under the label (space reserved on every tab, so nothing shifts). */}
                <span
                  aria-hidden="true"
                  className={`size-1 rounded-full transition-all duration-300 ${active ? "scale-100 bg-teal" : "scale-0 bg-transparent"}`}
                />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
