/**
 * Normalizes text for forgiving, accent-insensitive search in English and Arabic:
 * lowercases, removes Latin accents and Arabic diacritics/tatweel, and unifies
 * common Arabic letter variants (أ إ آ ٱ → ا, ة → ه, ى → ي, ؤ → و, ئ → ي).
 */
export function normalizeForSearch(text: string): string {
  return (
    text
      .toLowerCase()
      // Unify Arabic letter variants BEFORE Unicode decomposition: NFKD would split أ into ا + a
      // combining hamza, which would otherwise end up as a word break.
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      // Arabic diacritics (tashkeel, incl. combining hamza/madda) and tatweel
      .replace(/[ً-ٰٟـ]/g, "")
  )
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** True when every word of the query appears somewhere in the haystack (both pre-normalized). */
export function matchesQuery(haystack: string, query: string): boolean {
  if (!query) return true;
  return query.split(" ").every((word) => haystack.includes(word));
}
