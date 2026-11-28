import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ChevronRight, Gauge, HeartHandshake, Leaf, type LucideIcon } from "lucide-react";

export interface Tool {
  key: "stressCheck" | "calmHub" | "referral";
  href: string;
  title: string;
  description: string;
  /** Decorative photo: the tool's title and description carry the meaning. */
  image: StaticImageData;
}

const icons: Record<Tool["key"], LucideIcon> = {
  stressCheck: Gauge,
  calmHub: Leaf,
  referral: HeartHandshake,
};

/** App-style tool tiles: a list of rows on phones, photo cards from `md` up. */
export function ToolList({ tools }: { tools: Tool[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-3 md:gap-5">
      {tools.map((tool) => {
        const Icon = icons[tool.key];
        return (
          <li key={tool.key} className="reveal">
            <Link
              href={tool.href}
              className="group flex h-full items-center gap-4 overflow-hidden rounded-3xl border border-sage/25 bg-white/75 p-3 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-sage/50 hover:shadow-lift active:scale-[0.99] md:flex-col md:items-stretch md:gap-0 md:p-0"
            >
              <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-mint md:aspect-[16/9] md:size-auto md:rounded-none">
                <Image
                  src={tool.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 360px, 80px"
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-2 start-2 hidden size-10 items-center justify-center rounded-xl bg-cream/90 text-teal shadow-soft md:inline-flex">
                  <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
                </span>
              </div>
              <div className="min-w-0 flex-1 md:p-5">
                <h3 className="font-semibold text-teal md:text-lg">{tool.title}</h3>
                <p className="mt-0.5 line-clamp-2 text-sm leading-relaxed text-teal/80 md:mt-1.5 md:line-clamp-none md:text-base">
                  {tool.description}
                </p>
              </div>
              <ChevronRight aria-hidden="true" className="size-5 shrink-0 text-sage-ink transition-transform group-hover:translate-x-0.5 md:hidden rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
