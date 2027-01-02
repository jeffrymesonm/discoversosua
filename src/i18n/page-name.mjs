/**
 * page-name.mjs — The name of a page where it is listed (breadcrumb): the one of the menu or, for a
 * blog post, its heading and, for an excursion or an activity, its name.
 */
import { postOf } from '../data/blog/index.mjs';
import { ownPageOf } from '../data/own-pages/index.mjs';
import { t } from '../text.mjs';
import { ui } from './ui.mjs';

/**
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {string} The name.
 */
export function pageName(pageId, lang) {
  const named = postOf(pageId)?.h1 ?? ownPageOf(pageId)?.name;
  return named ? t(named, lang) : ui(`nav.${pageId}`, lang);
}
