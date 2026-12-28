/**
 * activity-cost.mjs — What each thing to do costs, for the activities page and llms.txt. The price of
 * an activity that is one of the guide's excursions comes from src/data/excursions.mjs, so the two
 * cannot say different things.
 */
import { formatUsd } from './format.mjs';
import { ui } from './i18n/ui.mjs';
import { t } from './text.mjs';
import { EXCURSIONS } from './data/excursions.mjs';

/**
 * The excursion of the guide an activity is, if it is one.
 * @param {object} a - Activity.
 * @returns {object|undefined} The excursion.
 * @throws {Error} When the activity names one that does not exist.
 */
export function excursionOf(a) {
  if (!a.excursion) return undefined;
  const excursion = EXCURSIONS.find((e) => e.id === a.excursion);
  if (!excursion) throw new Error(`activities/${a.id}: no excursion ${a.excursion}`);
  return excursion;
}

/**
 * What an activity costs, in a few words: the lowest price of the guide's excursion, or its own text.
 * @param {object} a - Activity with a glance.
 * @param {string} lang - Language code.
 * @returns {string} E.g. "Free" or "from US$17 per person, groups of 15+".
 */
export function costOf(a, lang) {
  const excursion = excursionOf(a);
  return excursion
    ? `${ui('excursions.from', lang)} ${formatUsd(excursion.from.usd)} ${t(excursion.from.condition, lang)}`
    : t(a.glance.cost, lang);
}
