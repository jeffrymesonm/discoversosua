/**
 * components.mjs — Small HTML pieces shared by the pages.
 */
import { esc, attr } from '../tools/lib/html.mjs';
import { imageSize } from '../tools/lib/image-size.mjs';
import { media } from './data/media.mjs';
import { rootPrefix, relativeHref } from './site.mjs';
import { t } from './text.mjs';
import { ui } from './i18n/ui.mjs';
import { longDate } from './format.mjs';
import { faqsOf } from './data/faq.mjs';
import { checkedOn } from '../tools/lib/freshness.mjs';

export { formatUsd, dayList } from './format.mjs';

/**
 * The phase-1 booking label. The only place it is written: phase 2 replaces this function.
 * @param {string} lang - Language code.
 * @returns {string} A button-shaped <span> (no link, no focus).
 */
export function bookingSoon(lang) {
  return `<span class="btn btn--soon">${esc(ui('booking.soon', lang))}</span>`;
}

/**
 * What closes an excursion: the button to the site that takes its bookings.
 * @param {{booking: {site: string, url: {en: string, es: string}}}} excursion - Excursion.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
export function bookingAction({ booking }, lang) {
  return `<a class="btn btn--primary" href="${attr(t(booking.url, lang))}" rel="noopener">${esc(ui('booking.on', lang).replace('{site}', booking.site))}</a>`;
}

/**
 * An <img> of a site photo, with its alt text from MEDIA and its real size.
 * @param {{file: string, lang: string, prefix: string, className?: string, loading?: 'lazy'|'eager',
 *   decorative?: boolean, sizes?: string}} options - decorative: empty alt (the photo adds nothing to read).
 * @returns {string} The tag.
 */
export function img({ file, lang, prefix, className, loading = 'lazy', decorative = false }) {
  const entry = media(file);
  const { width, height } = imageSize(file);
  const alt = decorative ? '' : t(entry.shows, lang);
  const cls = className ? ` class="${attr(className)}"` : '';
  const fetch = loading === 'eager' ? ' fetchpriority="high"' : '';
  return `<img${cls} src="${attr(prefix + file)}" width="${width}" height="${height}" alt="${attr(alt)}" loading="${loading}" decoding="async"${fetch}>`;
}

/**
 * The note under a photo that needs one: "Photo: <place>" when it was taken somewhere else than what
 * it illustrates (MEDIA.place), or its author and license when the license asks for them, saying that
 * it was cropped (Creative Commons BY and BY-SA).
 * @param {string} file - Photo path from the site root.
 * @param {string} lang - Language code.
 * @param {string} [tag] - Element to use: "p", "figcaption", or "span" inside a link (then the
 *   credit has no links of its own; the photo's own page has them).
 * @returns {string} The note, or "" when the photo needs none.
 */
export function photoNote(file, lang, tag = 'p') {
  const { place, credit } = media(file);
  const link = (url, text) => (tag === 'span' ? esc(text) : `<a href="${attr(url)}" rel="noopener">${esc(text)}</a>`);
  const parts = [
    ...(place ? [esc(t(place, lang))] : []),
    ...(credit.licenseUrl ? [link(credit.url, credit.author), link(credit.licenseUrl, credit.license), esc(ui('photo.cropped', lang))] : []),
  ];
  return parts.length ? `<${tag} class="photo-note">${esc(ui('photo.label', lang))}: ${parts.join(', ')}</${tag}>` : '';
}

/**
 * "Facts checked on <date>": when the page's facts were last checked (see tools/lib/freshness.mjs).
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {string} A <p> with a <time>.
 */
export function checkedLine(pageId, lang) {
  const iso = checkedOn(pageId);
  const [before, after] = ui('page.checked', lang).split('{date}');
  return `<p class="page-hero__checked">${esc(before)}<time datetime="${iso}">${esc(longDate(iso, lang))}</time>${esc(after)}</p>`;
}

/**
 * Header of an inner page: the handwritten <h1>, the quick answer, when its facts were checked and
 * the page photo.
 * @param {{pageId: string, lang: string}} options
 * @returns {string} Markup.
 */
export function pageHero({ pageId, lang }) {
  const prefix = rootPrefix(pageId, lang);
  return `<header class="page-hero container">
      <div class="page-hero__head">
        <h1 class="page-hero__title display" data-words>${esc(ui(`page.${pageId}.h1`, lang))}</h1>
        <p class="page-hero__lead">${esc(ui(`page.${pageId}.lead`, lang))}</p>
        ${checkedLine(pageId, lang)}
      </div>
      <figure class="page-hero__media card" data-reveal>
        <div class="page-hero__frame" data-zoom>
          ${img({ file: `assets/img/pages/${pageId}.webp`, lang, prefix, loading: 'eager' })}
        </div>${photoNote(`assets/img/pages/${pageId}.webp`, lang, 'figcaption')}
      </figure>
    </header>`;
}

/**
 * "Keep exploring": links to the next useful pages, closing every inner page.
 * @param {string} pageId - Current page.
 * @param {string} lang - Language code.
 * @param {Array<{page: string, key: string}>} items - Target page and its link text key.
 * @returns {string} Markup.
 */
export function nextLinks(pageId, lang, items) {
  const links = items.map(({ page, key }, i) => `<li><a class="btn ${i === 0 ? 'btn--primary' : 'btn--secondary'}" href="${attr(relativeHref(pageId, lang, page, lang))}">${esc(ui(key, lang))}</a></li>`).join('\n        ');
  return `<nav class="next container" aria-labelledby="next-title">
      <h2 class="next__title display" id="next-title">${esc(ui('next.title', lang))}</h2>
      <ul class="next__links">
        ${links}
      </ul>
    </nav>`;
}

/**
 * Frequently asked questions of a page (src/data/faq.mjs), each a question heading and its answer,
 * all visible: they are what search engines and AI assistants quote. The page's JSON-LD carries
 * the same questions (tools/lib/schema.mjs).
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {string} The section, or "" for a page without questions.
 */
export function faqSection(pageId, lang) {
  const faqs = faqsOf(pageId);
  if (!faqs.length) return '';
  const home = pageId === 'home';
  const items = faqs.map((f, i) => `<div class="faq__item card" id="faq-${attr(f.id)}" data-reveal style="--delay: ${(i % 2) * 80}ms">
          <h3 class="faq__question">${esc(t(f.question, lang))}</h3>
          <p class="faq__answer">${esc(t(f.answer, lang))}</p>
        </div>`).join('\n        ');
  const title = `<h2 class="${home ? 'section__title' : 'block__title'} display" id="faq-title" data-words>${esc(ui('faq.title', lang))}</h2>`;
  const list = `<div class="faq">
        ${items}
      </div>`;
  return home
    ? `<section class="section" id="faq" aria-labelledby="faq-title">
      <div class="container section__head">
        ${title}
      </div>
      <div class="container">
      ${list}
      </div>
    </section>`
    : `<section class="block container" id="faq" aria-labelledby="faq-title">
      ${title}
      ${list}
    </section>`;
}
