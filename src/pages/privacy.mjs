/**
 * privacy.mjs — /privacy/, the privacy policy: heading, short answer and date, then the contents next
 * to the text, laid out like a blog post. It is not in the menu; the footer of every page links to it.
 */
import { esc } from '../../tools/lib/html.mjs';
import { checkedOn } from '../../tools/lib/freshness.mjs';
import { dateLine } from '../components.mjs';
import { ui } from '../i18n/ui.mjs';
import { PRIVACY } from '../data/privacy.mjs';
import { articleBody } from './blog.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {object} What renderDocument needs. The page has no photo of its own, so its social
 *   preview is the one of the home page.
 */
export function render(lang) {
  const main = `<main id="main" data-menu-inert>
    <header class="page-hero container">
      <div class="page-hero__head">
        <h1 class="page-hero__title display" data-words>${esc(ui('page.privacy.h1', lang))}</h1>
        <p class="page-hero__lead">${esc(ui('page.privacy.lead', lang))}</p>
        <p class="page-hero__checked">${dateLine('page.updated', checkedOn('privacy'), lang)}</p>
      </div>
    </header>

    ${articleBody(PRIVACY.sections, { pageId: 'privacy', lang }, 'page.contents')}
  </main>`;
  return { title: ui('page.privacy.title', lang), description: ui('page.privacy.description', lang), main, jsonLd: [], scripts: [], ogImage: 'assets/img/hero-poster.webp' };
}
