interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
}

/** Eyebrow + heading + supporting text used at the top of page sections. */
export function SectionHeading({ id, eyebrow, title, description, align = "start" }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="text-sm font-semibold text-sage-ink ltr:uppercase ltr:tracking-[0.14em]">{eyebrow}</p>
      )}
      <h2 id={id} className="mt-3 text-3xl font-semibold text-teal sm:text-4xl ltr:tracking-tight">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-teal/80">{description}</p>}
    </div>
  );
}
