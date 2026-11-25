import type { ApaParts } from "@/content/references";
import { ACCESSED_ON } from "@/content/references";

/**
 * Renders one APA 7 reference. Citations are always presented in English APA form
 * (lang="en", LTR), as is standard; Arabic titles stay in Arabic, followed by the
 * bracketed English translation. Words such as "Retrieved … from" are part of the
 * citation format, not interface text.
 */
const RETRIEVED = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(
  new Date(`${ACCESSED_ON}T00:00:00Z`),
);

export function ApaCitation({ apa }: { apa: ApaParts }) {
  const link = apa.doi ?? apa.url;
  const title = apa.titleItalic ? <i>{apa.title}</i> : apa.title;

  return (
    <p lang="en" dir="ltr" className="text-start leading-relaxed text-teal/90 [overflow-wrap:anywhere]">
      {/* APA: author element ends with a period ("Eser, S. M." already does; group authors need one). */}
      {apa.authors.endsWith(".") ? apa.authors : `${apa.authors}.`} ({apa.date}).{" "}
      {apa.titleLang === "ar" ? (
        <span lang="ar" dir="rtl">
          {title}
        </span>
      ) : (
        title
      )}
      {apa.bracket ? <> {apa.bracket}</> : null}.{" "}
      {apa.journal && (
        <>
          <i>{apa.journal.name}</i>
          {apa.journal.volume && (
            <>
              , <i>{apa.journal.volume}</i>
            </>
          )}
          {apa.journal.issue && <>({apa.journal.issue})</>}
          {apa.journal.pages && <>, {apa.journal.pages}</>}.{" "}
        </>
      )}
      {apa.publisher && !apa.authors.startsWith(apa.publisher) && <>{apa.publisher}. </>}
      {apa.retrieved && <>Retrieved {RETRIEVED}, from </>}
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-teal underline decoration-sage/60 underline-offset-4 hover:decoration-teal"
      >
        {decodeURI(link)}
      </a>
    </p>
  );
}
