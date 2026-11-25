import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

interface QuickAccessCardProps {
  href: string;
  title: string;
  description: string;
  actionLabel: string;
  icon: LucideIcon;
  featured?: boolean;
}

/** Whole-card link with icon, title, short description and an action hint. */
export function QuickAccessCard({ href, title, description, actionLabel, icon: Icon, featured = false }: QuickAccessCardProps) {
  return (
    <Link
      href={href}
      className={`group relative flex h-full flex-col rounded-3xl border p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lift focus-visible:-translate-y-1 focus-visible:shadow-lift sm:p-7 ${
        featured
          ? "border-teal bg-teal text-cream shadow-soft"
          : "border-sage/30 bg-white/70 text-teal shadow-soft hover:border-sage/60"
      }`}
    >
      <span
        className={`inline-flex size-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 ${
          featured ? "bg-cream/10 text-mint" : "bg-mint text-teal"
        }`}
      >
        <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
      </span>

      <h3 className="mt-6 text-xl font-semibold">{title}</h3>
      <p className={`mt-2 flex-1 leading-relaxed ${featured ? "text-cream/75" : "text-teal/80"}`}>{description}</p>

      <span
        aria-hidden="true"
        className={`mt-6 inline-flex items-center gap-1.5 text-sm font-semibold ${featured ? "text-mint" : "text-teal"}`}
      >
        {actionLabel}
        <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
      </span>
    </Link>
  );
}
