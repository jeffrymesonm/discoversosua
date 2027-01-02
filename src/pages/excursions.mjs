/**
 * excursions.mjs — /excursions/: the five excursions with their lowest price, the full price table,
 * the way to the page of each one (own-page.mjs, which uses the same pieces) and how to book it: the
 * catamaran on its own site, and the others with the guide, by the form under the list (contact.js
 * sends it, booking.js helps to fill it in), WhatsApp or email.
 * No deposits, payment methods or boat details beyond the table.
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { excursionListNode } from '../../tools/lib/schema.mjs';
import { pageHero, nextLinks, img, bookingAction, formatUsd, faqSection, postsSection, formField, whoFields, messageForm } from '../components.mjs';
import { BOOKING_WHATSAPP, BRAND, relativeHref, rootPrefix } from '../site.mjs';
import { emailLink } from '../email-link.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { EXCURSIONS } from '../data/excursions.mjs';
import { excursionPageId } from '../data/own-pages/index.mjs';

/**
 * Price table of an excursion: by group size, with one more column if it has an option, or by boat.
 * @param {object} e - Excursion.
 * @param {string} lang - Language code.
 * @returns {string} A <table>.
 */
export function priceTable(e, lang) {
  const caption = `<caption>${esc(t(e.priceUnit, lang))}</caption>`;
  if (e.boats) {
    const rows = e.boats.map((b) => `<tr><th scope="row">${esc(t(b.name, lang))}</th><td>${formatUsd(b.usd)}</td><td>${b.included}</td><td>+${formatUsd(b.extraUsd)}</td></tr>`).join('\n              ');
    return `<div class="table-wrap"><table class="price-table">
              ${caption}
              <thead><tr><th scope="col">${esc(ui('excursions.boat', lang))}</th><th scope="col">${esc(ui('excursions.wholeBoat', lang))}</th><th scope="col">${esc(ui('excursions.people', lang))}</th><th scope="col">${esc(ui('excursions.extra', lang))}</th></tr></thead>
              <tbody>
              ${rows}
              </tbody>
            </table></div>`;
  }
  const rows = e.prices.map((p) => `<tr><th scope="row">${esc(t(p.group, lang))}</th><td>${formatUsd(p.usd)}</td>${e.option ? `<td>${formatUsd(p.optionUsd)}</td>` : ''}</tr>`).join('\n              ');
  const columns = e.option ? [t(e.option.without, lang), t(e.option.with, lang)] : [ui('excursions.perPerson', lang)];
  return `<div class="table-wrap"><table class="price-table">
              ${caption}
              <thead><tr>${[ui('excursions.group', lang), ...columns].map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
              <tbody>
              ${rows}
              </tbody>
            </table></div>`;
}

/**
 * The photo of each boat of an excursion, which opens the boat's page on the site that books it.
 * @param {object} e - Excursion with boats.
 * @param {string} lang - Language code.
 * @param {string} prefix - Path from the page back to the site root.
 * @returns {string} A list.
 */
export function boatList(e, lang, prefix) {
  return `<ul class="boats">
              ${e.boats.map((b) => `<li class="boats__item"><a class="boats__link" href="${attr(t(b.url, lang))}" rel="noopener"><figure>${img({ file: b.photo.src, lang, prefix, className: 'boats__img' })}<figcaption>${esc(t(b.name, lang))}</figcaption></figure></a></li>`).join('\n              ')}
            </ul>`;
}

/**
 * How to book an excursion: the button to the site that books it or, for those booked with the guide,
 * the form, WhatsApp (with the message begun) and the email, which opens the popup to write to us. The name of the excursion follows each
 * label for screen readers, which may read the links of a page out of their cards. The form is only on
 * this page: from here its button also chooses the excursion (data-book), and from the page of the
 * excursion it arrives with it in the address (?excursion=<id>); booking.js reads both.
 * @param {object} e - Excursion.
 * @param {string} lang - Language code.
 * @param {string} [pageId] - Page the buttons are on.
 * @returns {string} Markup.
 */
export function tripActions(e, lang, pageId = 'excursions') {
  const listed = pageId === 'excursions';
  const name = t(e.name, lang);
  const details = listed ? `\n              <a class="btn btn--secondary" href="${attr(relativeHref(pageId, lang, excursionPageId(e), lang))}">${esc(ui('own.details', lang))}<span class="sr-only">: ${esc(name)}</span></a>` : '';
  if (e.booking) return `<div class="trip__actions">${bookingAction(e, lang)}${details}</div>`;
  const form = listed ? `href="#book" data-book="${attr(e.name.es)}"` : `href="${attr(`${relativeHref(pageId, lang, 'excursions', lang)}?excursion=${e.id}#book`)}"`;
  const hello = ui('booking.hello', lang).replace('{excursion}', name).replace('{brand}', BRAND);
  const which = `<span class="sr-only">: ${esc(name)}</span>`;
  return `<div class="trip__actions">
              <a class="btn btn--primary" ${form}>${esc(ui('booking.here', lang))}${which}</a>
              <a class="btn btn--secondary" href="${attr(`${BOOKING_WHATSAPP.url}?text=${encodeURIComponent(hello)}`)}" rel="noopener">${esc(ui('booking.whatsapp', lang))}${which}</a>${details}
            </div>
            <p class="trip__email">${esc(ui('booking.email', lang))} ${emailLink({ excursion: { value: e.name.es, name, message: hello } })}</p>`;
}

/**
 * The booking form (id "book"), for the excursions booked with the guide. The user reads what it
 * sends, so the names of the fields and the excursion chosen are in Spanish on both versions.
 * @param {string} lang - Language code.
 * @returns {string} The section.
 */
function bookingSection(lang) {
  const text = (key) => ui(`booking.${key}`, lang);
  const options = EXCURSIONS.filter((e) => !e.booking).map((e) => `<option value="${attr(e.name.es)}" data-id="${attr(e.id)}">${esc(t(e.name, lang))}</option>`).join('');
  const fields = [
    formField('book-excursion', text('excursion'), `<span class="select"><select class="contact__input" id="book-excursion" name="excursion" autocomplete="off" required data-booking-excursion><option value="">${esc(text('choose'))}</option>${options}</select><svg aria-hidden="true" focusable="false"><use href="#icon-chevron"></use></svg></span>`, 'contact__field--wide'),
    formField('book-people', text('people'), '<input class="contact__input" id="book-people" name="personas" type="number" min="1" step="1" inputmode="numeric" required>'),
    formField('book-day', text('day'), '<input class="contact__input" id="book-day" name="dia" type="date" required data-booking-day>'),
    whoFields(lang),
  ].join('\n          ');
  const direct = esc(text('direct'))
    .replace('{whatsapp}', `<a href="${attr(BOOKING_WHATSAPP.url)}" rel="noopener">${esc(BOOKING_WHATSAPP.number)}</a>`)
    .replace('{email}', emailLink());
  return `<section class="block container booking" id="book" aria-labelledby="book-title">
      <h2 class="block__title display" id="book-title" data-words>${esc(text('title'))}</h2>
      <p class="block__text">${esc(text('text'))}</p>
      <div>
        ${messageForm({ pageId: 'excursions', lang, subject: 'Reserva de excursión', fields, send: text('send'), done: text('done') })}
      </div>
      <p class="booking__direct">${direct}</p>
    </section>`;
}

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const prefix = rootPrefix('excursions', lang);
  const trips = EXCURSIONS.map((e) => {
    const boats = e.boats ? `
            ${boatList(e, lang, prefix)}` : '';
    return `<article class="trip card" id="${attr(e.id)}" data-reveal>
          <div class="trip__media" data-zoom>${img({ file: e.photo.src, lang, prefix })}</div>
          <div class="trip__body">
            <h3 class="trip__title display"><a href="${attr(relativeHref('excursions', lang, excursionPageId(e), lang))}">${esc(t(e.name, lang))}</a></h3>
            <p class="trip__summary">${esc(t(e.summary, lang))}</p>
            <ul class="facts">
              ${e.facts.map((f) => `<li>${esc(t(f, lang))}</li>`).join('\n              ')}
            </ul>
            <p class="trip__price"><strong>${esc(ui('excursions.from', lang))} ${formatUsd(e.from.usd)}</strong> <span>${esc(t(e.from.condition, lang))}</span></p>
            ${priceTable(e, lang)}${boats}
            ${tripActions(e, lang)}
          </div>
        </article>`;
  }).join('\n        ');
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'excursions', lang })}

    <section class="block container" aria-labelledby="excursions-list">
      <h2 class="block__title display" id="excursions-list" data-words>${esc(ui('excursions.listTitle', lang))}</h2>
      <div class="trips">
        ${trips}
      </div>
      <p class="source-note">${esc(ui('excursions.note', lang))}</p>
    </section>

    ${bookingSection(lang)}

    ${postsSection('excursions', lang)}

    ${faqSection('excursions', lang)}

    ${nextLinks('excursions', lang, [{ page: 'activities', key: 'link.activities' }, { page: 'eat', key: 'link.eat' }])}
  </main>`;
  return {
    title: ui('page.excursions.title', lang), description: ui('page.excursions.description', lang), main,
    jsonLd: [excursionListNode(lang)], scripts: ['booking'],
  };
}
