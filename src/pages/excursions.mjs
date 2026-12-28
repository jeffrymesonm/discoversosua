/**
 * excursions.mjs — /excursions/: the five excursions with their lowest price, the full price table
 * and the button to the site that books each one.
 * No deposits, payment methods or boat details beyond the table.
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { excursionListNode } from '../../tools/lib/schema.mjs';
import { pageHero, nextLinks, img, bookingAction, formatUsd, faqSection, postsSection } from '../components.mjs';
import { rootPrefix } from '../site.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { EXCURSIONS } from '../data/excursions.mjs';

/**
 * Price table of an excursion: by group size, with one more column if it has an option, or by boat.
 * @param {object} e - Excursion.
 * @param {string} lang - Language code.
 * @returns {string} A <table>.
 */
function priceTable(e, lang) {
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
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const prefix = rootPrefix('excursions', lang);
  const trips = EXCURSIONS.map((e) => {
    const boats = e.boats ? `
            <ul class="boats">
              ${e.boats.map((b) => `<li class="boats__item"><a class="boats__link" href="${attr(t(b.url, lang))}" rel="noopener"><figure>${img({ file: b.photo.src, lang, prefix, className: 'boats__img' })}<figcaption>${esc(t(b.name, lang))}</figcaption></figure></a></li>`).join('\n              ')}
            </ul>` : '';
    return `<article class="trip card" id="${attr(e.id)}" data-reveal>
          <div class="trip__media" data-zoom>${img({ file: e.photo.src, lang, prefix })}</div>
          <div class="trip__body">
            <h3 class="trip__title display">${esc(t(e.name, lang))}</h3>
            <p class="trip__summary">${esc(t(e.summary, lang))}</p>
            <ul class="facts">
              ${e.facts.map((f) => `<li>${esc(t(f, lang))}</li>`).join('\n              ')}
            </ul>
            <p class="trip__price"><strong>${esc(ui('excursions.from', lang))} ${formatUsd(e.from.usd)}</strong> <span>${esc(t(e.from.condition, lang))}</span></p>
            ${priceTable(e, lang)}${boats}
            <div class="trip__actions">${bookingAction(e, lang)}</div>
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

    ${postsSection('excursions', lang)}

    ${faqSection('excursions', lang)}

    ${nextLinks('excursions', lang, [{ page: 'activities', key: 'link.activities' }, { page: 'eat', key: 'link.eat' }])}
  </main>`;
  return {
    title: ui('page.excursions.title', lang), description: ui('page.excursions.description', lang), main,
    jsonLd: [excursionListNode(lang)], scripts: [],
  };
}
