/**
 * activities.mjs — /activities/: the dance classes (with the button to the teacher's site), the four
 * activities the user will sell (with the booking label)
 * and general things to discover on your own (no prices, no named schools).
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { pageHero, nextLinks, picture, bookingAction, bookingSoon, photoNote, faqSection, postsSection } from '../components.mjs';
import { rootPrefix, relativeHref } from '../site.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { ACTIVITIES } from '../data/activities.mjs';

/**
 * One activity card.
 * @param {object} a - Activity.
 * @param {number} i - Position, for the reveal stagger.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
function card(a, i, lang) {
  const prefix = rootPrefix('activities', lang);
  const photo = a.photo ? `<div class="info-card__media">${picture({ file: a.photo.src, lang, prefix })}</div>${photoNote(a.photo.src, lang)}\n          ` : '';
  const action = a.booking ? bookingAction(a, lang)
    : a.bookable ? bookingSoon(lang)
    : a.page ? `<a class="btn btn--secondary" href="${attr(relativeHref('activities', lang, a.page, lang))}">${esc(ui('activities.seeMusic', lang))}</a>` : '';
  return `<article class="info-card card" id="${attr(a.id)}" data-reveal style="--delay: ${(i % 3) * 80}ms">
          ${photo}<h3 class="info-card__title display">${esc(t(a.name, lang))}</h3>
          <p class="info-card__text">${esc(t(a.body, lang))}</p>${action ? `\n          <div class="info-card__actions">${action}</div>` : ''}
        </article>`;
}

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const book = ACTIVITIES.filter((a) => a.bookable).map((a, i) => card(a, i, lang)).join('\n        ');
  const discover = ACTIVITIES.filter((a) => !a.bookable).map((a, i) => card(a, i, lang)).join('\n        ');
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'activities', lang })}

    <section class="block container" aria-labelledby="activities-book">
      <h2 class="block__title display" id="activities-book" data-words>${esc(ui('activities.bookTitle', lang))}</h2>
      <p class="block__text">${esc(ui('activities.bookText', lang))}</p>
      <div class="info-grid">
        ${book}
      </div>
    </section>

    <section class="block container" aria-labelledby="activities-discover">
      <h2 class="block__title display" id="activities-discover" data-words>${esc(ui('activities.discoverTitle', lang))}</h2>
      <div class="info-grid">
        ${discover}
      </div>
    </section>

    ${postsSection('activities', lang)}

    ${faqSection('activities', lang)}

    ${nextLinks('activities', lang, [{ page: 'excursions', key: 'link.excursions' }, { page: 'live-music', key: 'link.music' }])}
  </main>`;
  return { title: ui('page.activities.title', lang), description: ui('page.activities.description', lang), main, jsonLd: [], scripts: [] };
}
