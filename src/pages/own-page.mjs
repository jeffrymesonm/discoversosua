/**
 * own-page.mjs — The page of one excursion or one activity (src/data/own-pages/), from top to bottom:
 * where it is in the site, its name, what it is and its photo; a card with the essentials (where, when
 * and what it costs, or what the excursion includes) and how to book it, next to the text: the prices
 * of an excursion and what is good to know; the articles that tell more; three more of the same kind.
 *
 * The names, the photo, the prices and the buttons are those of the lists (activities.mjs and
 * excursions.mjs). The booking form is only on /excursions/, where the button leads with the excursion
 * already chosen.
 */
import { esc } from '../../tools/lib/html.mjs';
import { thingNode } from '../../tools/lib/schema.mjs';
import { breadcrumb, heroPhoto, checkedLine, bookingAction, bookingSoon, formatUsd, pageCards, postsSection, nextLinks } from '../components.mjs';
import { rootPrefix } from '../site.mjs';
import { ui } from '../i18n/ui.mjs';
import { rich } from '../rich-text.mjs';
import { t } from '../text.mjs';
import { costOf } from '../activity-cost.mjs';
import { POSTS } from '../data/blog/index.mjs';
import { OWN_PAGES, ownPageOf } from '../data/own-pages/index.mjs';
import { priceTable, boatList, tripActions } from './excursions.mjs';

/** How many others of the same kind a page ends with. */
const RELATED = 3;

/**
 * "from US$17" and for whom.
 * @param {object} e - Excursion.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
function fromPrice(e, lang) {
  return `<p class="trip__price"><strong>${esc(ui('excursions.from', lang))} ${formatUsd(e.from.usd)}</strong> <span>${esc(t(e.from.condition, lang))}</span></p>`;
}

/**
 * How to book an activity: the button to the site that takes it or, while it cannot be booked, a note.
 * @param {object} a - Activity.
 * @param {string} lang - Language code.
 * @returns {string} Markup, or "" for what needs no booking.
 */
function activityBooking(a, lang) {
  if (a.booking) return `<div class="trip__actions">${bookingAction(a, lang)}</div>`;
  if (!a.bookable) return '';
  return `<div class="trip__actions">${bookingSoon(lang)}</div>
          <p class="own__note">${esc(ui('own.soonText', lang))}</p>`;
}

/**
 * The card with the essentials.
 * @param {object} page - Own page.
 * @param {string} lang - Language code.
 * @returns {string} Markup, or "" when there is nothing to put in it (a museum that is closed).
 */
function essentials({ id, excursion, activity }, lang) {
  let titleKey = 'own.glance';
  let content;
  if (excursion) {
    content = `<ul class="facts">
            ${excursion.facts.map((f) => `<li>${esc(t(f, lang))}</li>`).join('\n            ')}
          </ul>
          ${fromPrice(excursion, lang)}
          ${tripActions(excursion, lang, id)}`;
  } else {
    const rows = activity.glance && [['Where', t(activity.glance.where, lang)], ['When', t(activity.glance.when, lang)], ['Cost', costOf(activity, lang)]]
      .map(([key, value]) => `<div><dt>${esc(ui(`activities.glance${key}`, lang))}</dt><dd>${esc(value)}</dd></div>`);
    if (!rows) titleKey = 'own.booking';
    content = [rows && `<dl class="own__glance">${rows.join('')}</dl>`, activityBooking(activity, lang)].filter(Boolean).join('\n          ');
  }
  if (!content) return '';
  return `<section class="own__card card" aria-labelledby="essentials-title">
          <h2 class="own__card-title display" id="essentials-title">${esc(ui(titleKey, lang))}</h2>
          ${content}
        </section>`;
}

/**
 * One section of the text.
 * @param {string} id - Its anchor.
 * @param {string} body - Markup.
 * @param {string} lang - Language code.
 * @param {string} [titleKey] - UI string of its heading.
 * @returns {string} Markup.
 */
function section(id, body, lang, titleKey = `own.${id}`) {
  return `<section id="${id}" aria-labelledby="${id}-title">
            <h2 class="display" id="${id}-title">${esc(ui(titleKey, lang))}</h2>
            ${body}
          </section>`;
}

/**
 * The next ones of the same kind, after this page's in the order of the lists; those that are closed
 * are left out.
 * @param {object} page - Own page.
 * @param {string} kind - "excursions" or "activities".
 * @param {string} lang - Language code.
 * @returns {string} The section.
 */
function related(page, kind, lang) {
  const all = OWN_PAGES.filter((p) => p.id.startsWith(`${kind}/`));
  const at = all.findIndex((p) => p.id === page.id);
  const others = [...all.slice(at + 1), ...all.slice(0, at)].map((p) => ownPageOf(p.id)).filter((p) => !p.activity?.closed).slice(0, RELATED);
  const topic = ({ excursion, activity }) => {
    if (excursion) return `${ui('excursions.from', lang)} ${formatUsd(excursion.from.usd)}`;
    return activity.glance ? t(activity.glance.where, lang) : ui('booking.soon', lang);
  };
  const cards = others.map((p) => ({ pageId: p.id, photo: p.photo, topic: topic(p), title: t(p.name, lang), text: t(p.description, lang) }));
  return `<section class="block container" id="more" aria-labelledby="more-title">
      <h2 class="block__title display" id="more-title">${esc(ui(`own.more.${kind}`, lang))}</h2>
      ${pageCards(cards, page.id, lang)}
    </section>`;
}

/**
 * The page of one excursion or activity.
 * @param {string} pageId - Page id, e.g. "excursions/damajagua".
 * @param {string} lang - Language code.
 * @returns {object} What renderDocument needs.
 */
export function renderOwnPage(pageId, lang) {
  const page = ownPageOf(pageId);
  const { excursion, activity } = page;
  const kind = pageId.split('/')[0];
  const from = { pageId, lang };
  const sections = [
    // An activity opens with its text, and an excursion with its summary: the text is here.
    ...(excursion && activity ? [section('about', `<p>${esc(t(activity.body, lang))}</p>`, lang)] : []),
    ...(excursion ? [section('prices', `<div class="own__prices card">${priceTable(excursion, lang)}
              <p class="source-note">${esc(ui('excursions.note', lang))}</p></div>${excursion.boats ? `
            ${boatList(excursion, lang, rootPrefix(pageId, lang))}` : ''}`, lang)] : []),
    // What nobody can do yet, or for now, has no "before you go": the points are for the meantime.
    section('know', `<ul>
              ${page.know.map((point) => `<li>${rich(t(point, lang), from)}</li>`).join('\n              ')}
            </ul>`, lang, excursion || activity.glance ? 'own.know' : 'own.meanwhile'),
  ];
  const card = essentials(page, lang);
  const main = `<main id="main" data-menu-inert>
    <article>
      <header class="page-hero page-hero--split container">
        <div class="page-hero__head">
          ${breadcrumb(pageId, lang)}
          <h1 class="page-hero__title page-hero__title--post display" data-words>${esc(t(page.name, lang))}</h1>
          <p class="page-hero__lead">${esc(t(excursion ? excursion.summary : activity.body, lang))}</p>
          ${checkedLine(pageId, lang)}
        </div>
        ${heroPhoto(page.photo, pageId, lang)}
      </header>

      <div class="own__body${card ? '' : ' own__body--plain'} container">
        ${card}
        <div class="prose">
          ${sections.join('\n          ')}
        </div>
      </div>
    </article>

    ${postsSection(pageId, lang, page.posts.map((id) => POSTS.find((post) => post.id === id)))}

    ${related(page, kind, lang)}

    ${nextLinks(pageId, lang, kind === 'excursions'
    ? [{ page: 'excursions', key: 'link.allExcursions' }, { page: 'activities', key: 'link.activities' }]
    : [{ page: 'activities', key: 'link.allActivities' }, { page: 'excursions', key: 'link.excursions' }])}
  </main>`;
  return {
    title: t(page.title, lang), description: t(page.description, lang), main,
    jsonLd: [thingNode(pageId, lang)].filter(Boolean), scripts: [], ogImage: page.photo,
  };
}
