/** about.mjs — /about/, who makes the guide (src/data/about.mjs). */
import { organizationNode } from '../../tools/lib/schema.mjs';
import { ABOUT } from '../data/about.mjs';
import { textPage } from '../text-page.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {object} What renderDocument needs.
 */
export function render(lang) {
  return textPage(ABOUT, lang, [organizationNode()]);
}
