/**
 * home.mjs — The home page, from top to bottom:
 * 1. hero: "Discover Sosúa" handwritten across the width (the <h1>), the lead, two buttons, the
 *    framed photo of Playa Sosúa and two floating cards: snorkeling and tonight's live music
 *    (tonight.js; it is about real places, so it shows no stock photo);
 * 2. mood: one sentence about Sosúa over photos that follow the pointer (trail.js);
 * 3. the guide: every entry of the other pages, filterable by category (guide-filter.js);
 * 4. this week's live music; 5. the excursions with their lowest price; 6. getting around, tips and
 *    the sister guide of Cabarete; 7. three posts of the blog; 8. the questions visitors ask about Sosúa.
 * Before all that, on the first view of the session, the opening: a window of photos shaped like a diving mask
 * that lands on the hero frame (intro-gate.js decides, preloader.js plays it).
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { organizationNode, websiteNode, placeNode } from '../../tools/lib/schema.mjs';
import { img, picture, formatUsd, venueNights, photoNote, faqSection, postCards } from '../components.mjs';
import { SISTER, relativeHref, rootPrefix } from '../site.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { RESTAURANTS, OTHER_PLACES } from '../data/restaurants.mjs';
import { VENUES, DAY_NAMES, musicDays, venueDays } from '../data/music.mjs';
import { ACTIVITIES } from '../data/activities.mjs';
import { EXCURSIONS } from '../data/excursions.mjs';
import { activityPageId, excursionPageId } from '../data/own-pages/index.mjs';
import { POSTS } from '../data/blog/index.mjs';

/** Photos of the pointer trail (drawings where there is none yet). */
const TRAIL = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `assets/img/trail/${n}.webp`);

/** Photos the mask window cycles through during the opening. */
const INTRO = [1, 4, 5].map((n) => `assets/img/intro/${n}.webp`);

/** Handwritten marks longer than this many letters are set smaller, to stay inside their box. */
const LONG_MARK = 12;

/** Guide filters, in order. */
const CATEGORIES = ['eat', 'live-music', 'activities', 'excursions'];

/**
 * Link from the home page to another page, optionally to a card on it.
 * @param {string} lang - Language code.
 * @param {string} page - Target page id.
 * @param {string} [anchor] - Element id on that page.
 * @returns {string} Escaped href.
 */
function to(lang, page, anchor) {
  return attr(relativeHref('home', lang, page, lang) + (anchor ? `#${anchor}` : ''));
}

/**
 * A weekday in three letters, e.g. "Wed" or "Mié".
 * @param {number} day - Weekday, 0 = Sunday.
 * @param {string} lang - Language code.
 * @returns {string} Short day name.
 */
function shortDay(day, lang) {
  return DAY_NAMES[lang][day].slice(0, 3);
}

/**
 * Short weekday names of a venue's nights, e.g. "Wed · Thu" (the mark of its guide card), or "Live"
 * when it has no fixed night.
 * @param {string} venueId - Venue id.
 * @param {string} lang - Language code.
 * @returns {string} Short day names.
 */
function venueMark(venueId, lang) {
  return venueDays(venueId).map((day) => shortDay(day, lang)).join(' · ') || ui('music.live', lang);
}

/**
 * Where one night's music is, in the few letters the small card has room for: the place's name, or
 * how many places there are ("2 places"), so none is picked over the others.
 * @param {object[]} venues - Places with music that night.
 * @param {string} lang - Language code.
 * @returns {string} The phrase.
 */
function whereInShort(venues, lang) {
  return venues.length === 1 ? venues[0].name : ui('music.places', lang).replace('{n}', venues.length);
}

/**
 * Every card of the guide, in category order. A card shows a photo, or, for restaurants and music
 * places (no licensed photos of them), a handwritten mark: the cuisine or the nights. The days out
 * stay on the activities page: the excursions have their own cards here.
 * @param {string} lang - Language code.
 * @returns {Array<{category: string, href: string, title: string, meta: string, photo?: string, mark?: string}>} Cards.
 */
function guideCards(lang) {
  return [
    ...[{ id: 'list', places: RESTAURANTS }, ...OTHER_PLACES].flatMap(({ id, places }) => places.map((r) => ({
      category: 'eat', href: to(lang, 'eat', r.id), title: r.name, meta: ui(`eat.${id}Title`, lang), mark: t(r.cuisine, lang),
    }))),
    ...VENUES.map((v) => ({ category: 'live-music', href: to(lang, 'live-music', v.id), title: v.name, meta: venueNights(v.id, lang), mark: venueMark(v.id, lang) })),
    ...ACTIVITIES.filter((a) => a.photo && !a.trip && !a.closed).map((a) => ({
      category: 'activities', href: to(lang, activityPageId(a)), title: t(a.name, lang),
      meta: ui('nav.activities', lang), photo: a.photo.src,
    })),
    ...EXCURSIONS.map((e) => ({
      category: 'excursions', href: to(lang, excursionPageId(e)), title: t(e.name, lang),
      meta: `${ui('excursions.from', lang)} ${formatUsd(e.from.usd)}`, photo: e.photo.src,
    })),
  ];
}

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const prefix = rootPrefix('home', lang);
  const nightsJson = JSON.stringify(musicDays().map(({ day, venues }) => ({ day, where: whereInShort(venues, lang) })));

  const hero = `<section class="hero" id="top" aria-labelledby="hero-title" data-hero>
      <div class="container hero__inner">
        <div class="hero__head">
          <h1 class="hero__title display wordmark" id="hero-title" data-fit="fill">${esc(ui('page.home.h1', lang))}</h1>
          <p class="hero__text" data-words data-words-trigger="hero">${esc(ui('page.home.lead', lang))}</p>
          <div class="hero__actions">
            <a class="btn btn--primary" href="${to(lang, 'excursions')}">${esc(ui('home.ctaExcursions', lang))}</a>
            <a class="btn btn--secondary" href="${to(lang, 'live-music')}">${esc(ui('home.ctaMusic', lang))}</a>
          </div>
        </div>

        <div class="hero__media card">
          <div class="hero__frame" data-zoom data-hero-media>
            ${img({ file: 'assets/img/hero-poster.webp', lang, prefix, className: 'hero__image', loading: 'eager' })}
          </div>
        </div>
      </div>

      <div class="float-card float-card--left" data-float="1">
        <a class="float-card__inner card" href="${to(lang, 'activities/snorkel-diving')}">
          ${img({ file: 'assets/img/snorkel.webp', lang, prefix, className: 'float-card__img', decorative: true })}
          <p class="label card glass"><span class="label__text display">${esc(ui('home.snorkelCard', lang))}</span></p>
        </a>
      </div>
      <div class="float-card float-card--right" data-float="0.75" data-tonight
           data-nights="${attr(nightsJson)}" data-day-names="${attr(JSON.stringify(DAY_NAMES[lang].map((_, day) => shortDay(day, lang))))}" data-today-label="${attr(ui('home.today', lang))}">
        <a class="float-card__inner card" href="${to(lang, 'live-music')}">
          <span class="float-card__mark display">${esc(ui('home.tonightMark', lang))}</span>
          <p class="label card glass"><span class="label__text display" data-tonight-text>${esc(ui('home.tonightFallback', lang))}</span></p>
        </a>
      </div>
    </section>`;

  const mood = `<section class="mood" aria-labelledby="mood-title" data-trail>
      <div class="trail" aria-hidden="true">
        <template data-trail-photos>${TRAIL.map((file) => `<div class="trail__item" data-trail-item>${picture({ file, lang, prefix, decorative: true })}</div>`).join('\n        ')}</template>
      </div>
      <div class="container mood__inner">
        <h2 class="mood__title display" id="mood-title" data-words>${esc(ui('home.moodTitle', lang))}</h2>
        <div class="mood__actions" data-reveal>
          <a class="btn btn--primary" href="${to(lang, 'activities')}">${esc(ui('home.moodActivities', lang))}</a>
          <a class="btn btn--secondary" href="${to(lang, 'eat')}">${esc(ui('home.moodEat', lang))}</a>
        </div>
      </div>
    </section>`;

  const cards = guideCards(lang).map((c, i) => `<li class="guide-item" data-category="${c.category}" data-reveal style="--delay: ${(i % 4) * 80}ms">
            <a class="guide-item__card card" href="${c.href}">
              ${c.photo ? picture({ file: c.photo, lang, prefix, className: 'guide-item__img', decorative: true }) : `<span class="guide-item__mark${c.mark.length > LONG_MARK ? ' guide-item__mark--long' : ''} display" aria-hidden="true">${esc(c.mark)}</span>`}
              <span class="guide-item__body">
                <span class="guide-item__title display">${esc(c.title)}</span>
                <span class="guide-item__meta">${esc(c.meta)}</span>${c.photo ? photoNote(c.photo, lang, 'span') : ''}
              </span>
            </a>
          </li>`).join('\n          ');
  const guide = `<section class="section" id="guide" aria-labelledby="guide-title">
      <div class="container section__head">
        <h2 class="section__title display" id="guide-title" data-words>${esc(ui('home.guideTitle', lang))}</h2>
        <p class="section__text">${esc(ui('home.guideText', lang))}</p>
        <div class="filters" role="group" aria-label="${attr(ui('home.filterLabel', lang))}" data-reveal>
          ${['all', ...CATEGORIES].map((c, i) => `<button class="filter card" type="button" aria-pressed="${i === 0}" data-filter="${c}"><span class="filter__text">${esc(ui(`filter.${c}`, lang))}</span></button>`).join('\n          ')}
        </div>
      </div>
      <div class="container">
        <ul class="guide-grid" data-guide-grid>
          ${cards}
        </ul>
        <p class="sr-only" aria-live="polite" data-filter-status data-status-one="${attr(ui('home.statusOne', lang))}" data-status-many="${attr(ui('home.statusMany', lang))}"></p>
      </div>
    </section>`;

  const week = `<section class="section" id="week" aria-labelledby="week-title">
      <div class="container section__head">
        <h2 class="section__title display" id="week-title" data-words>${esc(ui('home.weekTitle', lang))}</h2>
      </div>
      <div class="container">
        <ol class="nights">
          ${musicDays().map(({ day, venues }, i) => `<li class="night card" data-reveal style="--delay: ${i * 80}ms">
            <p class="night__day display">${esc(DAY_NAMES[lang][day])}</p>
            <ul class="night__venues">
              ${venues.map((v) => `<li><a class="night__venue" href="${to(lang, 'live-music', v.id)}">${esc(v.name)}</a></li>`).join('\n              ')}
            </ul>
          </li>`).join('\n          ')}
        </ol>
        <p class="section__more"><a class="btn btn--secondary" href="${to(lang, 'live-music')}">${esc(ui('home.weekLink', lang))}</a></p>
      </div>
    </section>`;

  const trips = `<section class="section" id="excursions" aria-labelledby="excursions-title">
      <div class="container section__head">
        <h2 class="section__title display" id="excursions-title" data-words>${esc(ui('home.excursionsTitle', lang))}</h2>
        <p class="section__text">${esc(ui('home.excursionsText', lang))}</p>
      </div>
      <div class="container">
        <ul class="highlight-grid highlight-grid--five">
          ${EXCURSIONS.map((e, i) => `<li data-reveal style="--delay: ${i * 80}ms">
            <a class="guide-item__card card" href="${to(lang, excursionPageId(e))}">
              ${img({ file: e.photo.src, lang, prefix, className: 'guide-item__img', decorative: true })}
              <span class="guide-item__body">
                <span class="guide-item__title display">${esc(t(e.name, lang))}</span>
                <span class="guide-item__meta">${esc(`${ui('excursions.from', lang)} ${formatUsd(e.from.usd)} · ${t(e.from.condition, lang)}`)}</span>
              </span>
            </a>
          </li>`).join('\n          ')}
        </ul>
        <p class="section__more"><a class="btn btn--primary" href="${to(lang, 'excursions')}">${esc(ui('home.excursionsLink', lang))}</a></p>
      </div>
    </section>`;

  const plan = `<section class="section" id="plan" aria-labelledby="plan-title">
      <div class="container section__head">
        <h2 class="section__title display" id="plan-title" data-words>${esc(ui('home.planTitle', lang))}</h2>
      </div>
      <div class="container">
        <ul class="highlight-grid highlight-grid--plan">
          ${['getting-around', 'services', 'tips'].map((id, i) => `<li data-reveal style="--delay: ${i * 80}ms">
            <a class="guide-item__card card" href="${to(lang, id)}">
              ${picture({ file: `assets/img/pages/${id}.webp`, lang, prefix, className: 'guide-item__img', decorative: true })}
              <span class="guide-item__body">
                <span class="guide-item__title display">${esc(ui(`page.${id}.h1`, lang))}</span>
                <span class="guide-item__text">${esc(ui(`page.${id}.lead`, lang))}</span>${photoNote(`assets/img/pages/${id}.webp`, lang, 'span')}
              </span>
            </a>
          </li>`).join('\n          ')}
          <li data-reveal style="--delay: 240ms">
            <a class="guide-item__card card" href="${attr(t(SISTER.url, lang))}" rel="noopener">
              ${img({ file: 'assets/img/sister.webp', lang, prefix, className: 'guide-item__img', decorative: true })}
              <span class="guide-item__body">
                <span class="guide-item__title display">${esc(ui('home.sisterTitle', lang))}</span>
                <span class="guide-item__text">${esc(ui('home.sisterText', lang))}</span>
              </span>
            </a>
          </li>
        </ul>
      </div>
    </section>`;

  const articles = `<section class="section" id="articles" aria-labelledby="articles-title">
      <div class="container section__head">
        <h2 class="section__title display" id="articles-title" data-words>${esc(ui('home.blogTitle', lang))}</h2>
        <p class="section__text">${esc(ui('home.blogText', lang))}</p>
      </div>
      <div class="container">
        ${postCards(POSTS.slice(0, 3), 'home', lang)}
        <p class="section__more"><a class="btn btn--secondary" href="${to(lang, 'blog')}">${esc(ui('home.blogLink', lang))}</a></p>
      </div>
    </section>`;

  const preloader = `<div class="preloader" aria-hidden="true" data-preloader>
    <div class="preloader__bg"></div>
    <div class="preloader__window" data-preloader-window>
      ${img({ file: 'assets/img/hero-poster.webp', lang, prefix, className: 'preloader__hero', decorative: true }).replace('<img ', '<img data-preloader-hero ')}
      <div class="preloader__slides" data-preloader-slides>
        ${INTRO.map((file, i) => img({ file, lang, prefix, className: i === 0 ? 'is-active' : undefined, decorative: true })).join('\n        ')}
      </div>
    </div>
    <div class="preloader__meta">
      <div class="preloader__bar" data-preloader-bar></div>
      <div class="preloader__count" data-preloader-count></div>
    </div>
  </div>`;

  const main = `<main id="main" data-menu-inert>
    ${hero}

    ${mood}

    ${guide}

    ${week}

    ${trips}

    ${plan}

    ${articles}

    ${faqSection('home', lang)}
  </main>`;
  return {
    title: ui('page.home.title', lang), description: ui('page.home.description', lang), main,
    jsonLd: [organizationNode(), websiteNode(lang), placeNode(lang, { full: true })],
    scripts: ['intro', 'preloader', 'trail', 'guide-filter', 'tonight'],
    styles: ['preloader', 'mask'],
    head: `<script src="${prefix}assets/js/intro-gate.js"></script>\n  `,
    bodyStart: preloader,
  };
}
