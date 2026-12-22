/**
 * page-name.mjs — The name of a page where it is listed (breadcrumb): the one of the menu or, for a
 * blog post, its heading.
 */
import { postOf } from '../data/blog/index.mjs';
import { t } from '../text.mjs';
import { ui } from './ui.mjs';

/**
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {string} The name.
 */
export function pageName(pageId, lang) {
  const post = postOf(pageId);
  return post ? t(post.h1, lang) : ui(`nav.${pageId}`, lang);
}
