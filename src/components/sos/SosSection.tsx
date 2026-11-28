import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface SosSectionProps {
  id: string;
  icon: LucideIcon;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

/** Card-style page section with an icon, heading and optional description. */
export function SosSection({ id, icon: Icon, title, description, children, className = "" }: SosSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`reveal rounded-[2rem] border border-sage/25 bg-white/75 p-5 shadow-soft sm:p-8 lg:p-10 ${className}`}
    >
      <div className="flex items-start gap-4">
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-teal text-mint shadow-soft">
          <Icon aria-hidden="true" className="size-6" strokeWidth={1.75} />
        </span>
        <div className="min-w-0">
          <h2 id={`${id}-title`} className="text-2xl font-semibold text-teal sm:text-3xl ltr:tracking-tight">
            {title}
          </h2>
          {description && <p className="mt-1.5 max-w-2xl leading-relaxed text-teal/80">{description}</p>}
        </div>
      </div>
      <div className="mt-6 sm:mt-8">{children}</div>
    </section>
  );
}
