/** privacy.mjs — /privacy/, the privacy policy (src/data/privacy.mjs). */
import { PRIVACY } from '../data/privacy.mjs';
import { textPage } from '../text-page.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {object} What renderDocument needs.
 */
export function render(lang) {
  return textPage(PRIVACY, lang);
}
