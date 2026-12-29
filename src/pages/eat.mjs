/**
 * eat.mjs — /eat/: the top 5 restaurants, with the line that says where the ranking comes from, and
 * under them the local food and the other places to eat, which are not from that ranking.
 * Cards have no photos: there are no licensed photos of these restaurants. Each one links to Google
 * Maps, for the way there and its phone.
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { restaurantListNode } from '../../tools/lib/schema.mjs';
import { pageHero, nextLinks, faqSection, postsSection, mapAction } from '../components.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { RANKING, RESTAURANTS, OTHER_PLACES } from '../data/restaurants.mjs';

/**
 * The cards of some places to eat.
 * @param {object[]} places - Entries of restaurants.mjs.
 * @param {string} lang - Language code.
 * @returns {string} List items.
 */
function placeCards(places, lang) {
  return places.map((r, i) => `<li class="info-card card" id="${attr(r.id)}" data-reveal style="--delay: ${i * 80}ms">
          <h3 class="info-card__title display">${esc(r.name)}</h3>
          <p class="info-card__meta">${esc(t(r.cuisine, lang))}</p>
          <p class="info-card__text">${esc(t(r.why, lang))}</p>
          ${mapAction(r.map, r.name, lang)}
        </li>`).join('\n        ');
}

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const others = OTHER_PLACES.map(({ id, places }) => `<section class="block container" aria-labelledby="eat-${id}">
      <h2 class="block__title display" id="eat-${id}" data-words>${esc(ui(`eat.${id}Title`, lang))}</h2>
      <ul class="info-grid info-grid--wide">
        ${placeCards(places, lang)}
      </ul>
    </section>`).join('\n\n    ');
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'eat', lang })}

    <section class="block container" aria-labelledby="eat-list">
      <h2 class="block__title display" id="eat-list" data-words>${esc(ui('eat.listTitle', lang))}</h2>
      <ol class="info-grid info-grid--ranked">
        ${placeCards(RESTAURANTS, lang)}
      </ol>
      <p class="source-note"><a href="${attr(RANKING.url)}" rel="noopener">${esc(t(RANKING.label, lang))}</a></p>
    </section>

    ${others}

    ${postsSection('eat', lang)}

    ${faqSection('eat', lang)}

    ${nextLinks('eat', lang, [{ page: 'live-music', key: 'link.music' }, { page: 'excursions', key: 'link.excursions' }])}
  </main>`;
  return {
    title: ui('page.eat.title', lang), description: ui('page.eat.description', lang), main,
    jsonLd: [restaurantListNode(lang)], scripts: [],
  };
}
