"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

export interface MainNavItem {
  key: string;
  href: string;
  label: string;
}

interface MainNavProps {
  items: MainNavItem[];
  homeHref: string;
  labels: { nav: string; mobileNav: string; openMenu: string; closeMenu: string };
}

function isActive(pathname: string, href: string, homeHref: string) {
  if (href === homeHref) return pathname === homeHref;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop link row (xl and up) plus an accessible disclosure menu for smaller screens. */
export function MainNav({ items, homeHref, labels }: MainNavProps) {
  const pathname = usePathname() ?? homeHref;
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on Escape and return focus to the toggle button.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <nav aria-label={labels.nav} className="hidden xl:block">
        <ul className="flex items-center gap-1">
          {items.map((item) => {
            const active = isActive(pathname, item.href, homeHref);
            return (
              <li key={item.key}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative inline-flex rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    active ? "bg-mint text-teal" : "text-teal/80 hover:bg-mint/60 hover:text-teal"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span aria-hidden="true" className="absolute inset-x-4 -bottom-px h-0.5 rounded-full bg-sage" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.closeMenu : labels.openMenu}
        onClick={() => setOpen((v) => !v)}
        className="order-last inline-flex size-11 items-center justify-center rounded-full border border-teal/20 bg-white/60 text-teal transition-colors hover:bg-mint xl:hidden"
      >
        {open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-sage/30 bg-cream shadow-lift xl:hidden"
      >
        <nav aria-label={labels.mobileNav} className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <ul className="grid gap-1 sm:grid-cols-2">
            {items.map((item) => {
              const active = isActive(pathname, item.href, homeHref);
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-base font-medium transition-colors ${
                      active ? "bg-mint text-teal" : "text-teal/80 hover:bg-mint/60"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`size-1.5 rounded-full ${active ? "bg-sage" : "bg-transparent"}`}
                    />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}
