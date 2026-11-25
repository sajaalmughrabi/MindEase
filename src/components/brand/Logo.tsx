import Link from "next/link";

interface LogoProps {
  href: string;
  label: string;
  tagline?: string;
  tone?: "dark" | "light";
}

/** MindEase mark: a leaf held inside a soft circle — growth within a safe space. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" focusable="false">
      <rect width="40" height="40" rx="12" fill="#254D4A" />
      <circle cx="20" cy="20" r="12.5" fill="none" stroke="#8FAF9D" strokeWidth="1.6" opacity="0.7" />
      <path d="M20 11.5c-5 3.4-6.8 7.6-5.2 11.6 1 2.4 3 3.6 5.2 3.6s4.2-1.2 5.2-3.6c1.6-4-.2-8.2-5.2-11.6Z" fill="#E7F0EA" />
      <path d="M20 15.5v13" stroke="#254D4A" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ href, label, tagline, tone = "dark" }: LogoProps) {
  const light = tone === "light";
  return (
    <Link href={href} aria-label={label} className="group inline-flex items-center gap-3 rounded-xl">
      <LogoMark className="size-10 transition-transform duration-500 ease-out group-hover:rotate-[-6deg]" />
      {/* The brand name stays Latin and LTR in both languages. */}
      <span className="flex flex-col leading-none" dir="ltr">
        <span className={`font-sans text-xl font-semibold tracking-tight ${light ? "text-cream" : "text-teal"}`}>
          Mind<span className="text-sage">Ease</span>
        </span>
        {tagline && (
          <span
            className={`mt-1 hidden text-xs font-medium sm:block ${light ? "text-cream/75" : "text-teal/80"}`}
            dir="auto"
          >
            {tagline}
          </span>
        )}
      </span>
    </Link>
  );
}
