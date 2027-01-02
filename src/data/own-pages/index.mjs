/**
 * index.mjs — The page of its own that every excursion and every activity has, under the page that
 * lists them: /excursions/<slug>/ and /activities/<slug>/, with a slug in each language.
 *
 * What they are, their photo and their prices come from excursions.mjs and activities.mjs, as in the
 * lists, so the two cannot say different things. Here is only what the own page adds:
 * - `id`: the page id, "<excursions or activities>/<id of the excursion or activity>";
 * - `slug`; `title` (search results, up to 60 characters) and `description` (100 to 160);
 * - `know`: the points of "Good to know", each starting in bold, with the markup of rich-text.mjs;
 * - `posts`: the articles that tell more, by id;
 * - `place`: its schema.org type, for the ones that are a place;
 * - `sources`: where the facts of `know` come from, mostly those of the articles.
 *
 * Two kinds of activity have no page here: those that are one of the excursions, because that page is
 * theirs too, and those with a page in the menu (`page`). The build stops if any other is missing.
 * Nothing is invented, as in the rest of the guide: what is little known has a short page.
 */
import { ACTIVITIES } from '../activities.mjs';
import { EXCURSIONS } from '../excursions.mjs';
import { ACTIVITY_PAGES } from './activities.mjs';
import { EXCURSION_PAGES } from './excursions.mjs';

/** Every own page, the excursions first, in the order of the lists. */
export const OWN_PAGES = [...EXCURSION_PAGES, ...ACTIVITY_PAGES];

/**
 * The page of an excursion.
 * @param {object} excursion - Excursion.
 * @returns {string} Page id, e.g. "excursions/damajagua".
 */
export function excursionPageId(excursion) {
  return `excursions/${excursion.id}`;
}

/**
 * The page of an activity: its own, that of the excursion it is or the one it has in the menu.
 * @param {object} activity - Activity.
 * @returns {string} Page id, e.g. "activities/whale-watching".
 */
export function activityPageId(activity) {
  return activity.page ?? (activity.excursion ? `excursions/${activity.excursion}` : `activities/${activity.id}`);
}

/**
 * What an own page shows.
 * @param {string} pageId - Page id.
 * @returns {object|undefined} Its entry with its name, its photo and the excursion and the activity it
 *   is about (an excursion is usually an activity too), or undefined for any other page.
 */
export function ownPageOf(pageId) {
  const page = OWN_PAGES.find((p) => p.id === pageId);
  if (!page) return undefined;
  const excursion = EXCURSIONS.find((e) => excursionPageId(e) === pageId);
  const activity = ACTIVITIES.find((a) => activityPageId(a) === pageId);
  const { name, photo } = excursion ?? activity;
  return { ...page, name, photo: photo.src, excursion, activity };
}

/**
 * Excursions and activities without their page, and pages of something that does not exist.
 * @returns {string[]} One message per problem; empty when everything has its page.
 */
export function ownPageProblems() {
  const needed = new Set([...EXCURSIONS.map(excursionPageId), ...ACTIVITIES.filter((a) => !a.page).map(activityPageId)]);
  const written = new Set(OWN_PAGES.map((p) => p.id));
  return [
    ...[...needed].filter((id) => !written.has(id)).map((id) => `own-pages/${id}: this page is missing`),
    ...[...written].filter((id) => !needed.has(id)).map((id) => `own-pages/${id}: there is no such excursion or activity`),
  ];
}
