/**
 * freshness.mjs — When the facts of each page were last checked: the latest `checked` date among
 * the sources of the data the page shows (and of its questions). It is the page's <lastmod> in the
 * sitemap, its dateModified in the JSON-LD and the "Facts checked on …" line under its heading, so
 * all three move only when someone checks the facts again, not when the design changes.
 */
import { PAGES } from '../../src/site.mjs';
import { SOSUA } from '../../src/data/place.mjs';
import { RANKING, ALL_RESTAURANTS } from '../../src/data/restaurants.mjs';
import { VENUES } from '../../src/data/music.mjs';
import { ACTIVITIES } from '../../src/data/activities.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { TRANSPORT, TRANSPORT_NOTE } from '../../src/data/transport.mjs';
import { LINES } from '../../src/data/routes.mjs';
import { BUSES } from '../../src/data/buses.mjs';
import { SERVICES } from '../../src/data/services.mjs';
import { TIPS, USEFUL_SITES } from '../../src/data/tips.mjs';
import { faqsOf } from '../../src/data/faq.mjs';
import { POSTS, postOf } from '../../src/data/blog/index.mjs';
import { ownPageOf } from '../../src/data/own-pages/index.mjs';
import { ABOUT } from '../../src/data/about.mjs';
import { PRIVACY } from '../../src/data/privacy.mjs';

/** The data each inner page shows; the home page shows a bit of everything. */
const PAGE_DATA = {
  eat: [RANKING, ...ALL_RESTAURANTS],
  'live-music': VENUES,
  activities: ACTIVITIES,
  excursions: EXCURSIONS,
  'getting-around': [...LINES, BUSES, TRANSPORT_NOTE, ...TRANSPORT],
  services: SERVICES,
  tips: [...TIPS, ...USEFUL_SITES],
  blog: POSTS,
};

/**
 * The entries behind a page that is not in the menu: the post or, for the page of an excursion or an
 * activity, its own entry and those of what it shows.
 * @param {string} pageId - Page id.
 * @returns {object[]} Entries.
 */
function entriesOf(pageId) {
  const own = ownPageOf(pageId);
  return [postOf(pageId), own, own?.excursion, own?.activity].filter(Boolean);
}

/**
 * Every `checked` date of some entries: theirs, and their sources'.
 * @param {object[]} entries - Data entries.
 * @returns {string[]} Dates, YYYY-MM-DD.
 */
function datesOf(entries) {
  return entries.flatMap((e) => [e.checked, ...(e.sources || []).map((s) => s.checked)]).filter(Boolean);
}

/**
 * The day a page's facts were last checked; for "About us" and the privacy policy, the day their text
 * last changed (the home page does not count them).
 * @param {string} pageId - Page id.
 * @returns {string} Date, YYYY-MM-DD.
 * @throws {Error} For a page with no dated data.
 */
export function checkedOn(pageId) {
  const text = [ABOUT, PRIVACY].find((p) => p.id === pageId);
  if (text) return text.updated;
  const entries = pageId === 'home'
    ? [SOSUA, ...Object.values(PAGE_DATA).flat(), ...PAGES.flatMap((p) => faqsOf(p.id))]
    : [...(PAGE_DATA[pageId] || entriesOf(pageId)), ...faqsOf(pageId)];
  const dates = datesOf(entries).sort();
  if (!dates.length) throw new Error(`No checked date for page ${pageId}`);
  return dates[dates.length - 1];
}
