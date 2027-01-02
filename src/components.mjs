/**
 * components.mjs — Small HTML pieces shared by the pages.
 */
import { esc, attr } from '../tools/lib/html.mjs';
import { imageSize } from '../tools/lib/image-size.mjs';
import { PHONE_MEDIA, needsPhoneVersion, phoneFile } from '../tools/lib/phone-photo.mjs';
import { media } from './data/media.mjs';
import { neededPhoto } from './data/photos-needed.mjs';
import { iconSvg } from './icons.mjs';
import { BRAND, CONTACT_FORM, EMAIL, pageTrail, rootPrefix, relativeHref } from './site.mjs';
import { t } from './text.mjs';
import { ui } from './i18n/ui.mjs';
import { pageName } from './i18n/page-name.mjs';
import { longDate } from './format.mjs';
import { faqsOf } from './data/faq.mjs';
import { postPageId, postsFor } from './data/blog/index.mjs';
import { checkedOn } from '../tools/lib/freshness.mjs';
import { mapUrl } from './maps.mjs';

export { formatUsd, dayList, venueNights } from './format.mjs';

/**
 * The phase-1 booking label. The only place it is written: phase 2 replaces this function.
 * @param {string} lang - Language code.
 * @returns {string} A button-shaped <span> (no link, no focus).
 */
export function bookingSoon(lang) {
  return `<span class="btn btn--soon">${esc(ui('booking.soon', lang))}</span>`;
}

/**
 * What closes an excursion or an activity booked on another site: the button to it.
 * @param {{booking: {site: string, url: {en: string, es: string}}}} item - Excursion or activity.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
export function bookingAction({ booking }, lang) {
  return `<a class="btn btn--primary" href="${attr(t(booking.url, lang))}" rel="noopener">${esc(ui('booking.on', lang).replace('{site}', booking.site))}</a>`;
}

/**
 * What closes the card of a place: the button to Google Maps. The name of the place follows the
 * label for screen readers, which may read the links of a page out of their cards.
 * @param {{query: string, kind?: 'place'|'phone'|'spot'|'list'}} map - What to search for and what
 *   the map gives (see src/maps.mjs).
 * @param {string} name - Title of the card.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
export function mapAction({ query, kind = 'place' }, name, lang) {
  return `<div class="info-card__actions"><a class="btn btn--secondary" href="${attr(mapUrl(query))}" rel="noopener">${esc(ui(`map.${kind}`, lang))}<span class="sr-only">: ${esc(name)}</span></a></div>`;
}

/**
 * An <img> of a site photo, with its alt text from MEDIA and its real size. A heavy one comes in a
 * <picture> that gives phones their lighter version (tools/lib/phone-photo.mjs).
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
  const tag = `<img${cls} src="${attr(prefix + file)}" width="${width}" height="${height}" alt="${attr(alt)}" loading="${loading}" decoding="async"${fetch}>`;
  if (!needsPhoneVersion(file)) return tag;
  const phone = phoneFile(file);
  const size = imageSize(phone);
  return `<picture><source media="${PHONE_MEDIA}" srcset="${attr(prefix + phone)}" width="${size.width}" height="${size.height}">${tag}</picture>`;
}

/**
 * A site photo or, while it is still to take, the drawing that holds its place. The drawing is hidden
 * from screen readers: the text next to it says the same.
 * @param {object} options - Those of img(); the drawing uses `file` and `className`.
 * @returns {string} The <img>, or a <span class="art">.
 */
export function picture(options) {
  const needed = neededPhoto(options.file);
  if (!needed) return img(options);
  const cls = options.className ? ` ${options.className}` : '';
  return `<span class="${attr(`art${cls}`)}" aria-hidden="true">${iconSvg(needed.icon)}</span>`;
}

/**
 * The note under a photo that needs one: "Photo: <place>" when it was taken somewhere else than what
 * it illustrates (MEDIA.place), or its author and license when the license asks for them, saying that
 * it was cropped (Creative Commons BY and BY-SA).
 * @param {string} file - Photo path from the site root.
 * @param {string} lang - Language code.
 * @param {string} [tag] - Element to use: "p", "figcaption", or "span" inside a link (then the
 *   credit has no links of its own; the photo's own page has them).
 * @returns {string} The note, or "" when the photo needs none or is still to take.
 */
export function photoNote(file, lang, tag = 'p') {
  if (neededPhoto(file)) return '';
  const { place, credit } = media(file);
  const link = (url, text) => (tag === 'span' ? esc(text) : `<a href="${attr(url)}" rel="noopener">${esc(text)}</a>`);
  const parts = [
    ...(place ? [esc(t(place, lang))] : []),
    ...(credit.licenseUrl ? [link(credit.url, credit.author), link(credit.licenseUrl, credit.license), esc(ui('photo.cropped', lang))] : []),
  ];
  return parts.length ? `<${tag} class="photo-note">${esc(ui('photo.label', lang))}: ${parts.join(', ')}</${tag}>` : '';
}

/**
 * A sentence with a date in it, as a <time>.
 * @param {string} key - UI string with a {date} in it.
 * @param {string} iso - Date, YYYY-MM-DD.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
export function dateLine(key, iso, lang) {
  const [before, after] = ui(key, lang).split('{date}');
  return `${esc(before)}<time datetime="${iso}">${esc(longDate(iso, lang))}</time>${esc(after)}`;
}

/**
 * "Facts checked on <date>": when the page's facts were last checked (see tools/lib/freshness.mjs).
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {string} A <p> with a <time>.
 */
export function checkedLine(pageId, lang) {
  return `<p class="page-hero__checked">${dateLine('page.checked', checkedOn(pageId), lang)}</p>`;
}

/**
 * The wide photo of a page header, with its note when it needs one, or a lower band with its drawing.
 * @param {string} file - Photo path from the site root.
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {string} A <figure>.
 */
export function heroPhoto(file, pageId, lang) {
  const frame = neededPhoto(file) ? 'class="page-hero__frame page-hero__frame--art"' : 'class="page-hero__frame" data-zoom';
  return `<figure class="page-hero__media card" data-reveal>
        <div ${frame}>
          ${picture({ file, lang, prefix: rootPrefix(pageId, lang), loading: 'eager' })}
        </div>${photoNote(file, lang, 'figcaption')}
      </figure>`;
}

/**
 * Where a page under another one is, e.g. Home / Blog / this post.
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
export function breadcrumb(pageId, lang) {
  const items = pageTrail(pageId).map((id) => (id === pageId
    ? `<li aria-current="page">${esc(pageName(id, lang))}</li>`
    : `<li><a href="${attr(relativeHref(pageId, lang, id, lang))}">${esc(pageName(id, lang))}</a></li>`));
  return `<nav class="crumbs" aria-label="${attr(ui('nav.breadcrumb', lang))}"><ol>${items.join('')}</ol></nav>`;
}

/**
 * Header of an inner page: the handwritten <h1>, the quick answer, when its facts were checked and
 * the page photo.
 * @param {{pageId: string, lang: string}} options
 * @returns {string} Markup.
 */
export function pageHero({ pageId, lang }) {
  return `<header class="page-hero container">
      <div class="page-hero__head">
        <h1 class="page-hero__title display" data-words>${esc(ui(`page.${pageId}.h1`, lang))}</h1>
        <p class="page-hero__lead">${esc(ui(`page.${pageId}.lead`, lang))}</p>
        ${checkedLine(pageId, lang)}
      </div>
      ${heroPhoto(`assets/img/pages/${pageId}.webp`, pageId, lang)}
    </header>`;
}

/**
 * Cards that lead to other pages: photo, topic, heading and what each one tells.
 * @param {Array<{pageId: string, photo: string, topic: string, title: string, text: string}>} items -
 *   What each card says, in the language of the page, and the page it leads to.
 * @param {string} fromPageId - Page the cards are on.
 * @param {string} lang - Language code.
 * @returns {string} A list; one or two cards take the whole width too.
 */
export function pageCards(items, fromPageId, lang) {
  const prefix = rootPrefix(fromPageId, lang);
  const cards = items.map(({ pageId, photo, topic, title, text }, i) => `<li data-reveal style="--delay: ${(i % 3) * 80}ms">
          <article class="post-card card">
            ${picture({ file: photo, lang, prefix, className: 'post-card__img', decorative: true })}
            <div class="post-card__body">
              <p class="post-card__topic">${esc(topic)}</p>
              <h3 class="post-card__title display"><a class="post-card__link" href="${attr(relativeHref(fromPageId, lang, pageId, lang))}">${esc(title)}</a></h3>
              <p class="post-card__text">${esc(text)}</p>${photoNote(photo, lang, 'span')}
            </div>
          </article>
        </li>`).join('\n        ');
  return `<ul class="post-grid post-grid--${Math.min(items.length, 3)}">
        ${cards}
      </ul>`;
}

/**
 * Cards that lead to blog posts.
 * @param {object[]} posts - Posts.
 * @param {string} fromPageId - Page the cards are on.
 * @param {string} lang - Language code.
 * @returns {string} A list.
 */
export function postCards(posts, fromPageId, lang) {
  const items = posts.map((post) => ({ pageId: postPageId(post.id), photo: post.photo, topic: t(post.topic, lang), title: t(post.h1, lang), text: t(post.description, lang) }));
  return pageCards(items, fromPageId, lang);
}

/**
 * The blog posts that go deeper into what a page tells.
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @param {object[]} [posts] - The posts: by default, those that name the page.
 * @returns {string} The section, or "" for a page no post is about.
 */
export function postsSection(pageId, lang, posts = postsFor(pageId)) {
  if (!posts.length) return '';
  return `<section class="block container" id="blog" aria-labelledby="blog-title">
      <h2 class="block__title display" id="blog-title" data-words>${esc(ui('blog.moreTitle', lang))}</h2>
      ${postCards(posts, pageId, lang)}
    </section>`;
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
 * @param {string} [titleKey] - UI string of the heading.
 * @returns {string} The section, or "" for a page without questions.
 */
export function faqSection(pageId, lang, titleKey = 'faq.title') {
  const faqs = faqsOf(pageId);
  if (!faqs.length) return '';
  const home = pageId === 'home';
  const items = faqs.map((f, i) => `<div class="faq__item card" id="faq-${attr(f.id)}" data-reveal style="--delay: ${(i % 2) * 80}ms">
          <h3 class="faq__question">${esc(t(f.question, lang))}</h3>
          <p class="faq__answer">${esc(t(f.answer, lang))}</p>
        </div>`).join('\n        ');
  const title = `<h2 class="${home ? 'section__title' : 'block__title'} display" id="faq-title" data-words>${esc(ui(titleKey, lang))}</h2>`;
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

/**
 * One labelled field of a form.
 * @param {string} id - Id of the control.
 * @param {string} label - Its label.
 * @param {string} control - The control, with that id.
 * @param {string} [className] - Class to add to the field.
 * @returns {string} Markup.
 */
export function formField(id, label, control, className = '') {
  return `<div class="contact__field${className && ` ${className}`}">
            <label class="contact__label" for="${attr(id)}">${esc(label)}</label>
            ${control}
          </div>`;
}

/**
 * The two fields every form asks for: who writes, and where the answer goes.
 * @param {string} lang - Language code.
 * @param {string} [prefix] - Start of their ids, which are unique in the page.
 * @returns {string} Markup.
 */
export function whoFields(lang, prefix = 'contact') {
  return `${formField(`${prefix}-name`, ui('contact.name', lang), `<input class="contact__input" id="${prefix}-name" name="name" type="text" autocomplete="name" required>`)}
          ${formField(`${prefix}-email`, ui('contact.email', lang), `<input class="contact__input" id="${prefix}-email" name="email" type="email" autocomplete="email" required>`)}`;
}

/** The subject of the email: what it is about, the guide and the language of the visitor. */
const fullSubject = (subject, lang) => `${subject} desde ${BRAND} (${lang.toUpperCase()})`;

/**
 * A form that writes to the guide, and the thanks that take its place. It posts to
 * Formspree, and assets/js/contact.js sends it without leaving the page. Formspree gives a meaning to
 * some names: "email" is who the answer goes to, "subject" the subject of the email, "_language" the
 * language of its own pages, and a message with "_gotcha" filled in, which only robots see, is thrown away.
 * @param {{pageId: string, lang: string, subject: string, fields: string, send: string, done: string, popup?: boolean}} options -
 *   pageId: the page it is on; subject: in Spanish, for the user; fields: their markup; send: the
 *   label of the button; done: the thanks; popup: it is the one of writeDialog, which opens with
 *   JavaScript, so write.js says where it posts to and the page does not (robots would use it for spam).
 * @returns {string} Markup.
 */
export function messageForm({ pageId, lang, subject, fields, send, done, popup = false }) {
  const text = (key) => esc(ui(`contact.${key}`, lang));
  const says = ['sending', 'invalid', 'busy', 'failed'].map((key) => `data-${key}="${attr(ui(`contact.${key}`, lang).replace('{email}', EMAIL))}"`).join(' ');
  const trap = popup ? 'write-trap' : 'contact-trap';
  const start = popup ? `class="contact" data-form="${attr(CONTACT_FORM.split('/').pop())}"` : `class="contact card" action="${attr(CONTACT_FORM)}"`;
  return `<form ${start} method="post" ${says} data-contact-form${popup ? '' : ' data-reveal'}>
          <input type="hidden" name="subject" value="${attr(fullSubject(subject, lang))}">
          <input type="hidden" name="_language" value="${attr(lang)}">
          <div class="contact__trap" aria-hidden="true"><label for="${trap}">${text('trap')}</label><input id="${trap}" name="_gotcha" type="text" tabindex="-1" autocomplete="off"></div>
          ${fields}
          <div class="contact__end">
            <button class="btn btn--primary" type="submit" data-contact-send>${esc(send)}</button>
            <p class="contact__privacy">${text('privacy')} <a href="${attr(relativeHref(pageId, lang, 'privacy', lang))}#data-we-receive">${esc(ui('nav.privacy', lang))}</a></p>
          </div>
          <p class="contact__status" role="status" data-contact-status></p>
        </form>
        <p class="contact contact--done${popup ? '' : ' card'}" tabindex="-1" data-contact-done hidden>${esc(done)}</p>`;
}

/**
 * The popup that every email address of the guide opens (email-link.mjs, assets/js/write.js): the form to
 * write to us. Next to an excursion it also asks for the day and the people. It is on every page; the
 * home page had the same form open at the end, which the user removed (2027-01-01).
 * @param {string} pageId - Page it is on.
 * @param {string} lang - Language code.
 * @param {boolean} withTrips - Whether the page has an address next to an excursion.
 * @returns {string} Markup.
 */
export function writeDialog(pageId, lang, withTrips) {
  const text = (key) => esc(ui(`contact.${key}`, lang));
  const trip = withTrips ? `<fieldset class="contact__trip" data-write-trip data-text="${attr(ui('contact.tripText', lang))}" data-subject="${attr(fullSubject('Reserva de excursión', lang))}" disabled hidden>
            <input type="hidden" name="excursion">
            ${formField('write-people', ui('booking.people', lang), '<input class="contact__input" id="write-people" name="personas" type="number" min="1" step="1" inputmode="numeric" required>')}
            ${formField('write-day', ui('booking.day', lang), '<input class="contact__input" id="write-day" name="dia" type="date" required>')}
          </fieldset>
          ` : '';
  const message = formField('write-message', ui('contact.message', lang), '<textarea class="contact__input contact__input--long" id="write-message" name="message" rows="4" required data-write-message></textarea>', 'contact__field--wide');
  return `<dialog class="write" aria-labelledby="write-title" aria-describedby="write-text" data-write>
    <div class="write__body">
      <div class="write__head">
        <h2 class="write__title display" id="write-title" tabindex="-1" autofocus data-write-title>${text('title')}</h2>
        <button class="write__close" type="button" aria-label="${attr(ui('contact.close', lang))}" data-write-close><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
      </div>
      <p class="write__text" id="write-text" data-write-text>${text('text')}</p>
      <div>
        ${messageForm({ pageId, lang, subject: 'Mensaje', fields: `${trip}${whoFields(lang, 'write')}\n          ${message}`, send: ui('contact.send', lang), done: ui('contact.done', lang), popup: true })}
      </div>
    </div>
  </dialog>`;
}
