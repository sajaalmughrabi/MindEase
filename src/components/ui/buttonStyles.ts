export type ButtonVariant = "primary" | "secondary";

const base =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-all duration-300 ease-out active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-teal text-cream shadow-soft hover:bg-teal-deep hover:shadow-lift disabled:hover:bg-teal",
  secondary: "border border-teal/25 bg-white/60 text-teal hover:border-teal/50 hover:bg-mint disabled:hover:bg-white/60",
};

/** Shared class list so links (ButtonLink) and native buttons (Button) look identical. */
export function buttonClasses(variant: ButtonVariant = "primary", extra = ""): string {
  return `${base} ${variants[variant]} ${extra}`;
}
