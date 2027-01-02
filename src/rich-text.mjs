/**
 * rich-text.mjs — The little markup that the blog posts and the pages of the excursions and activities
 * use inside their texts:
 * - **bold**;
 * - [text](page:activities/jewish-museum) or [text](page:tips#sea), a page of the guide, optionally
 *   one of its anchors;
 * - [text](post:history), another post;
 * - [text](https://…), another site;
 * - [text](email), the guide's email address, which opens the popup to write to us (its text is the address).
 * Links between pages are written by id, so a renamed page or post breaks the build, not the link.
 */
import { esc } from '../tools/lib/html.mjs';
import { postPageId } from './data/blog/index.mjs';
import { emailLink } from './email-link.mjs';
import { relativeHref } from './site.mjs';

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const BOLD = /\*\*([^*]+)\*\*/g;

/**
 * The address a link target stands for.
 * @param {string} target - "page:<id>[#anchor]", "post:<id>" or an https URL.
 * @param {{pageId: string, lang: string}} from - Page the link is on.
 * @returns {string} The href.
 * @throws {Error} For any other target, or a page or post that does not exist.
 */
function hrefOf(target, { pageId, lang }) {
  if (target.startsWith('https://')) return target;
  const [, kind, id, anchor] = target.match(/^(page|post):([a-z/-]+)(#[a-z0-9-]+)?$/) ?? [];
  if (!kind) throw new Error(`${pageId}: unknown link target ${target}`);
  return relativeHref(pageId, lang, kind === 'post' ? postPageId(id) : id, lang) + (anchor ?? '');
}

/**
 * A text of a post as HTML.
 * @param {string} text - Text with the markup above.
 * @param {{pageId: string, lang: string}} from - Page it is printed on.
 * @returns {string} Markup.
 */
export function rich(text, from) {
  return esc(text)
    .replace(BOLD, '<strong>$1</strong>')
    .replace(LINK, (_, label, target) => {
      if (target === 'email') return emailLink();
      const rel = target.startsWith('https://') ? ' rel="noopener"' : '';
      // The text is escaped already, "&" included, so only the quotes are left.
      return `<a href="${hrefOf(target, from).replace(/"/g, '&quot;')}"${rel}>${label}</a>`;
    });
}

/**
 * A text of a post without its markup.
 * @param {string} text - Text with the markup above.
 * @returns {string} Plain text.
 */
export function plain(text) {
  return text.replace(BOLD, '$1').replace(LINK, '$1');
}
