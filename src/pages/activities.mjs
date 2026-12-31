/**
 * activities.mjs — /activities/: what to do in and around the town. First a table with everything at
 * a glance (where, when, what it costs), which is also the ItemList of the JSON-LD; then the things
 * to do in town, the day trips (no prices of others, no named schools) and, last, what can be booked:
 * diving, the dance classes and the horse ranch (with the button to the site of whoever gives them) and the four
 * activities the user will sell (with the booking label).
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { pageHero, nextLinks, picture, bookingAction, bookingSoon, photoNote, faqSection, postsSection } from '../components.mjs';
import { rootPrefix, relativeHref } from '../site.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { excursionOf, costOf } from '../activity-cost.mjs';
import { ACTIVITIES } from '../data/activities.mjs';
import { postPageId } from '../data/blog/index.mjs';
import { activityListNode } from '../../tools/lib/schema.mjs';

/** Link from this page to another page of the guide. */
const to = (lang, pageId) => relativeHref('activities', lang, pageId, lang);

/**
 * Everything there is to do, in one table: where, when and what it costs. Each name leads to its card.
 * On a phone the rows are stacked, and every cell shows the name of its column (data-label).
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
function glanceTable(lang) {
  const caption = ui('activities.glanceCaption', lang);
  const [what, ...labels] = ['What', 'Where', 'When', 'Cost'].map((name) => ui(`activities.glance${name}`, lang));
  const head = [what, ...labels].map((label) => `<th scope="col">${esc(label)}</th>`).join('');
  const rows = ACTIVITIES.filter((a) => a.glance).map((a) => `<tr><th scope="row"><a href="#${attr(a.id)}">${esc(t(a.name, lang))}</a></th>${[t(a.glance.where, lang), t(a.glance.when, lang), costOf(a, lang)].map((value, i) => `<td data-label="${attr(labels[i])}">${esc(value)}</td>`).join('')}</tr>`);
  return `<div class="table-wrap card glance" tabindex="0" role="region" aria-label="${attr(caption)}">
        <table class="post-table">
          <caption>${esc(caption)}</caption>
          <thead><tr>${head}</tr></thead>
          <tbody>
            ${rows.join('\n            ')}
          </tbody>
        </table>
      </div>`;
}

/**
 * The buttons of an activity: where to book it and where to read more, if there are such places.
 * @param {object} a - Activity.
 * @param {string} lang - Language code.
 * @returns {string} Markup, or "".
 */
function action(a, lang) {
  if (a.bookable && !a.booking) return bookingSoon(lang);
  const link = (href, key) => `<a class="btn btn--secondary" href="${attr(href)}">${esc(ui(key, lang))}<span class="sr-only">: ${esc(t(a.name, lang))}</span></a>`;
  const links = [
    ...(a.booking ? [bookingAction(a, lang)] : []),
    ...(a.excursion ? [link(`${to(lang, 'excursions')}#${a.excursion}`, 'activities.seeExcursion')] : []),
    ...(a.post ? [link(to(lang, postPageId(a.post)), 'activities.readPost')] : []),
  ];
  if (links.length) return links.join(' ');
  if (a.page) return `<a class="btn btn--secondary" href="${attr(to(lang, a.page))}">${esc(ui('activities.seeMusic', lang))}</a>`;
  return '';
}

/**
 * One activity card.
 * @param {object} a - Activity.
 * @param {number} i - Position, for the reveal stagger.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
function card(a, i, lang) {
  const prefix = rootPrefix('activities', lang);
  const file = (a.photo ?? excursionOf(a)?.photo)?.src;
  const photo = file ? `<div class="info-card__media">${picture({ file, lang, prefix })}</div>${photoNote(file, lang)}\n          ` : '';
  const button = action(a, lang);
  return `<article class="info-card card" id="${attr(a.id)}" data-reveal style="--delay: ${(i % 3) * 80}ms">
          ${photo}<h3 class="info-card__title display">${esc(t(a.name, lang))}</h3>
          <p class="info-card__text">${esc(t(a.body, lang))}</p>${button ? `\n          <div class="info-card__actions">${button}</div>` : ''}
        </article>`;
}

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const cards = (list) => list.map((a, i) => card(a, i, lang)).join('\n        ');
  const town = cards(ACTIVITIES.filter((a) => !a.bookable && !a.trip));
  const trips = cards(ACTIVITIES.filter((a) => a.trip));
  const book = cards(ACTIVITIES.filter((a) => a.bookable));
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'activities', lang })}

    <section class="block container" aria-labelledby="activities-glance">
      <h2 class="block__title display" id="activities-glance" data-words>${esc(ui('activities.glanceTitle', lang))}</h2>
      ${glanceTable(lang)}
    </section>

    <section class="block container" aria-labelledby="activities-discover">
      <h2 class="block__title display" id="activities-discover" data-words>${esc(ui('activities.discoverTitle', lang))}</h2>
      <div class="info-grid">
        ${town}
      </div>
    </section>

    <section class="block container" aria-labelledby="activities-trips">
      <h2 class="block__title display" id="activities-trips" data-words>${esc(ui('activities.tripsTitle', lang))}</h2>
      <p class="block__text">${esc(ui('activities.tripsText', lang))}</p>
      <div class="info-grid">
        ${trips}
      </div>
    </section>

    <section class="block container" aria-labelledby="activities-book">
      <h2 class="block__title display" id="activities-book" data-words>${esc(ui('activities.bookTitle', lang))}</h2>
      <p class="block__text">${esc(ui('activities.bookText', lang))}</p>
      <div class="info-grid">
        ${book}
      </div>
    </section>

    ${postsSection('activities', lang)}

    ${faqSection('activities', lang)}

    ${nextLinks('activities', lang, [{ page: 'excursions', key: 'link.excursions' }, { page: 'live-music', key: 'link.music' }])}
  </main>`;
  return { title: ui('page.activities.title', lang), description: ui('page.activities.description', lang), main, jsonLd: [activityListNode(lang)], scripts: [] };
}
