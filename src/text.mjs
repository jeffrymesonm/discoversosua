/**
 * text.mjs — Bilingual text values ({en, es}) used across the data and the pages.
 */

/**
 * Picks one language of a bilingual text.
 * @param {{en?: string, es?: string}} text - Bilingual value.
 * @param {string} lang - Language code.
 * @returns {string} The text in that language.
 * @throws {Error} When that language is missing or empty, so no page ships with a hole.
 */
export function t(text, lang) {
  const value = text ? text[lang] : undefined;
  if (typeof value !== 'string' || value.trim() === '') throw new Error(`Missing ${lang} text`);
  return value;
}
