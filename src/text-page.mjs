/**
 * text-page.mjs — A page that is only text: heading, short answer and date, then the contents next to
 * the text, laid out like a blog post. "About us" and the privacy policy are made with it. They are
 * not in the menu; the footer of every page links to them.
 */
import { esc } from '../tools/lib/html.mjs';
import { dateLine } from './components.mjs';
import { ui } from './i18n/ui.mjs';
import { articleBody } from './pages/blog.mjs';

/**
 * @param {{id: string, updated: string, sections: object[]}} text - The page's id, the day its text
 *   last changed (YYYY-MM-DD) and its sections, in the blocks of the blog posts.
 * @param {string} lang - Language code.
 * @param {object[]} [jsonLd] - Structured data of its own.
 * @returns {object} What renderDocument needs. These pages have no photo of their own, so their
 *   social preview is the one of the home page.
 */
export function textPage({ id, updated, sections }, lang, jsonLd = []) {
  const main = `<main id="main" data-menu-inert>
    <header class="page-hero container">
      <div class="page-hero__head">
        <h1 class="page-hero__title display" data-words>${esc(ui(`page.${id}.h1`, lang))}</h1>
        <p class="page-hero__lead">${esc(ui(`page.${id}.lead`, lang))}</p>
        <p class="page-hero__checked">${dateLine('page.updated', updated, lang)}</p>
      </div>
    </header>

    ${articleBody(sections, { pageId: id, lang }, 'page.contents')}
  </main>`;
  return { title: ui(`page.${id}.title`, lang), description: ui(`page.${id}.description`, lang), main, jsonLd, scripts: [], ogImage: 'assets/img/hero-poster.webp' };
}
