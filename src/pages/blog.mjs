/**
 * blog.mjs — /blog/, the list of posts, and the page of each post, from top to bottom: breadcrumb,
 * heading, short answer, dates and photo; the contents next to the text; the questions; the sources;
 * three more posts and the next useful pages of the guide.
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { checkedOn } from '../../tools/lib/freshness.mjs';
import { organizationNode, blogNode, blogPostingNode } from '../../tools/lib/schema.mjs';
import { pageHero, heroPhoto, dateLine, nextLinks, faqSection, postCards, photoNote, img } from '../components.mjs';
import { pageTrail, relativeHref, rootPrefix } from '../site.mjs';
import { ui } from '../i18n/ui.mjs';
import { pageName } from '../i18n/page-name.mjs';
import { rich, plain } from '../rich-text.mjs';
import { t } from '../text.mjs';
import { POSTS, postPageId } from '../data/blog/index.mjs';

/** Words an adult reads in a minute, for the reading time. */
const WORDS_PER_MINUTE = 220;

/** How many other posts a post ends with. */
const RELATED = 3;

/**
 * A table cell or caption: bilingual, or the same in both languages (a year, a place).
 * @param {string|{en: string, es: string}} value - Value.
 * @param {string} lang - Language code.
 * @returns {string} Text.
 */
function cell(value, lang) {
  return typeof value === 'string' ? value : t(value, lang);
}

/**
 * Every text of a block, in one language.
 * @param {object} block - Block of a section.
 * @param {string} lang - Language code.
 * @returns {string[]} Texts, with their markup.
 */
function blockTexts(block, lang) {
  if (block.p) return [t(block.p, lang)];
  if (block.list || block.steps) return (block.list || block.steps).map((item) => t(item, lang));
  if (block.table) return [block.table.head, ...block.table.rows].flat().map((value) => cell(value, lang));
  return [];
}

/**
 * How many words a post has, with its short answer and its questions.
 * @param {object} post - Post.
 * @param {string} lang - Language code.
 * @returns {number} Words.
 */
export function wordCount(post, lang) {
  const texts = [
    t(post.answer, lang),
    ...post.sections.flatMap((s) => [t(s.heading, lang), ...s.body.flatMap((block) => blockTexts(block, lang))]),
    ...post.faqs.flatMap((f) => [t(f.question, lang), t(f.answer, lang)]),
  ];
  return texts.map((text) => plain(text).split(/\s+/).length).reduce((a, b) => a + b, 0);
}

/**
 * One block of a section.
 * @param {object} block - Block.
 * @param {{pageId: string, lang: string}} from - Page it is printed on.
 * @returns {string} Markup.
 * @throws {Error} For a block of no known kind.
 */
function blockHtml(block, from) {
  const { lang, pageId } = from;
  if (block.p) return `<p>${rich(t(block.p, lang), from)}</p>`;
  if (block.list || block.steps) {
    const tag = block.steps ? 'ol' : 'ul';
    return `<${tag}>
            ${(block.list || block.steps).map((item) => `<li>${rich(t(item, lang), from)}</li>`).join('\n            ')}
          </${tag}>`;
  }
  if (block.table) {
    const { caption, head, rows } = block.table;
    return `<div class="table-wrap card" tabindex="0" role="region" aria-label="${attr(cell(caption, lang))}">
            <table class="post-table">
              <caption>${esc(cell(caption, lang))}</caption>
              <thead><tr>${head.map((h) => `<th scope="col">${esc(cell(h, lang))}</th>`).join('')}</tr></thead>
              <tbody>
                ${rows.map(([first, ...rest]) => `<tr><th scope="row">${rich(cell(first, lang), from)}</th>${rest.map((value) => `<td>${rich(cell(value, lang), from)}</td>`).join('')}</tr>`).join('\n                ')}
              </tbody>
            </table>
          </div>`;
  }
  if (block.photo) {
    return `<figure class="post-photo card">
            ${img({ file: block.photo, lang, prefix: rootPrefix(pageId, lang) })}${photoNote(block.photo, lang, 'figcaption')}
          </figure>`;
  }
  throw new Error(`${pageId}: unknown block ${Object.keys(block)}`);
}

/**
 * Sections of text with their contents next to them.
 * @param {object[]} sections - Sections: id, heading and body, a list of blocks.
 * @param {{pageId: string, lang: string}} from - Page they are printed on.
 * @param {string} [contentsKey] - UI string over the contents.
 * @returns {string} Markup.
 */
export function articleBody(sections, from, contentsKey = 'blog.contents') {
  const { lang } = from;
  const heading = (s) => esc(t(s.heading, lang));
  return `<div class="post__body container">
        <nav class="toc card" aria-labelledby="toc-title">
          <p class="toc__title" id="toc-title">${esc(ui(contentsKey, lang))}</p>
          <ol>
            ${sections.map((s) => `<li><a href="#${attr(s.id)}">${heading(s)}</a></li>`).join('\n            ')}
          </ol>
        </nav>
        <div class="prose">
        ${sections.map((s) => `<section id="${attr(s.id)}" aria-labelledby="${attr(s.id)}-title">
          <h2 class="display" id="${attr(s.id)}-title">${heading(s)}</h2>
          ${s.body.map((block) => blockHtml(block, from)).join('\n          ')}
        </section>`).join('\n        ')}
        </div>
      </div>`;
}

/**
 * Home › Blog › this post.
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
function breadcrumb(pageId, lang) {
  const items = pageTrail(pageId).map((id) => (id === pageId
    ? `<li aria-current="page">${esc(pageName(id, lang))}</li>`
    : `<li><a href="${attr(relativeHref(pageId, lang, id, lang))}">${esc(pageName(id, lang))}</a></li>`));
  return `<nav class="crumbs" aria-label="${attr(ui('nav.breadcrumb', lang))}"><ol>${items.join('')}</ol></nav>`;
}

/**
 * The blog page: every post, in the order of the data.
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'blog', lang })}

    <section class="block container" aria-labelledby="posts-title">
      <h2 class="block__title display" id="posts-title" data-words>${esc(ui('blog.listTitle', lang))}</h2>
      ${postCards(POSTS, 'blog', lang)}
    </section>

    ${nextLinks('blog', lang, [{ page: 'activities', key: 'link.activities' }, { page: 'getting-around', key: 'link.gettingAround' }])}
  </main>`;
  return { title: ui('page.blog.title', lang), description: ui('page.blog.description', lang), main, jsonLd: [organizationNode(), blogNode(lang)], scripts: [] };
}

/**
 * The page of one post.
 * @param {object} post - Post.
 * @param {string} lang - Language code.
 * @returns {object} What renderDocument needs.
 */
export function renderPost(post, lang) {
  const pageId = postPageId(post.id);
  const minutes = Math.max(1, Math.round(wordCount(post, lang) / WORDS_PER_MINUTE));
  const others = POSTS.filter((other) => other !== post);
  const start = POSTS.indexOf(post) % others.length;
  const related = [...others.slice(start), ...others.slice(0, start)].slice(0, RELATED);
  const main = `<main id="main" data-menu-inert>
    <article class="post">
      <header class="page-hero container">
        <div class="page-hero__head">
          ${breadcrumb(pageId, lang)}
          <h1 class="page-hero__title page-hero__title--post display" data-words>${esc(t(post.h1, lang))}</h1>
          <div class="answer card">
            <p class="answer__label">${esc(ui('blog.answer', lang))}</p>
            <p class="page-hero__lead">${esc(t(post.answer, lang))}</p>
          </div>
          <p class="page-hero__checked">${dateLine('blog.published', post.published, lang)} · ${dateLine('page.checked', checkedOn(pageId), lang)} · ${esc(ui('blog.minutes', lang).replace('{n}', minutes))}</p>
        </div>
        ${heroPhoto(post.photo, pageId, lang)}
      </header>

      ${articleBody(post.sections, { pageId, lang })}

    ${faqSection(pageId, lang, 'blog.faqTitle')}

    <section class="block container" id="sources" aria-labelledby="sources-title">
      <h2 class="block__title display" id="sources-title">${esc(ui('blog.sources', lang))}</h2>
      <p class="block__text">${esc(ui('blog.sourcesText', lang))}</p>
      <ul class="sources">
        ${post.sources.filter((s) => s.url).map((s) => `<li><a href="${attr(s.url)}" rel="noopener">${esc(cell(s.name, lang))}</a></li>`).join('\n        ')}
      </ul>
    </section>
    </article>

    <section class="block container" aria-labelledby="related-title">
      <h2 class="block__title display" id="related-title">${esc(ui('blog.related', lang))}</h2>
      ${postCards(related, pageId, lang)}
    </section>

    ${nextLinks(pageId, lang, post.next)}
  </main>`;
  return {
    title: t(post.title, lang), description: t(post.description, lang), main,
    jsonLd: [organizationNode(), blogPostingNode(post, lang, wordCount(post, lang))],
    scripts: [], ogImage: post.photo,
    article: { published: post.published, modified: checkedOn(pageId), section: t(post.topic, lang) },
  };
}
