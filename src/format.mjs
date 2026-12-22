/**
 * format.mjs — Prices, day lists and dates written the way each language writes them. Kept apart
 * from components.mjs so the data (the frequently asked questions) can use them too.
 */
import { ui } from './i18n/ui.mjs';
import { DAY_NAMES, venueDays } from './data/music.mjs';

/**
 * A price in US dollars, the Dominican way (comma for thousands, point for cents), in both languages.
 * @param {number} usd - Amount.
 * @returns {string} E.g. "US$12", "US$123.95", "US$1,000".
 */
export function formatUsd(usd) {
  const [whole, cents] = usd.toFixed(2).split('.');
  return `US$${whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${cents === '00' ? '' : `.${cents}`}`;
}

/**
 * A price in Dominican pesos, the way fares are written in the country.
 * @param {number} dop - Amount, whole pesos.
 * @returns {string} E.g. "RD$100".
 */
export function formatDop(dop) {
  return `RD$${String(dop).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

/**
 * A time of the day, the way the country writes it.
 * @param {string} time - "HH:MM", 24 h.
 * @returns {string} E.g. "4:50 AM".
 */
export function formatTime(time) {
  const [hour, minute] = time.split(':');
  return `${Number(hour) % 12 || 12}:${minute} ${Number(hour) < 12 ? 'AM' : 'PM'}`;
}

/**
 * Weekdays written as a phrase: "Wednesday and Thursday" / "Miércoles y jueves" (Spanish writes
 * day names in lower case inside a sentence).
 * @param {number[]} days - Weekdays, 0 = Sunday.
 * @param {string} lang - Language code.
 * @returns {string} The phrase.
 */
export function dayList(days, lang) {
  const names = days.map((d, i) => (lang === 'es' && i > 0 ? DAY_NAMES[lang][d].toLowerCase() : DAY_NAMES[lang][d]));
  return listPhrase(names, lang);
}

/**
 * When there is music at a place, as a phrase.
 * @param {string} venueId - Venue id.
 * @param {string} lang - Language code.
 * @returns {string} E.g. "Wednesday and Saturday", or that it has no fixed night.
 */
export function venueNights(venueId, lang) {
  const days = venueDays(venueId);
  return days.length ? dayList(days, lang) : ui('music.noFixedNight', lang);
}

/**
 * Items joined as a phrase: "a, b and c" / "a, b y c".
 * @param {string[]} items - Items, already written.
 * @param {string} lang - Language code.
 * @returns {string} The phrase.
 */
export function listPhrase(items, lang) {
  return items.length > 1 ? `${items.slice(0, -1).join(', ')} ${ui('list.and', lang)} ${items[items.length - 1]}` : items[0];
}

/**
 * A YYYY-MM-DD date in words: "December 20, 2026" / "20 de diciembre de 2026".
 * @param {string} iso - Date, YYYY-MM-DD.
 * @param {string} lang - Language code.
 * @returns {string} The date.
 */
export function longDate(iso, lang) {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}

/**
 * The month of a YYYY-MM-DD date in words: "June 2020" / "junio de 2020".
 * @param {string} iso - Date, YYYY-MM-DD.
 * @param {string} lang - Language code.
 * @returns {string} The month and its year.
 */
export function longMonth(iso, lang) {
  return new Intl.DateTimeFormat(lang === 'es' ? 'es-ES' : 'en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}

/**
 * The text with its first letter in lower case (for a sentence that continues after a colon).
 * @param {string} text - Text.
 * @returns {string} The text.
 */
export function lowerFirst(text) {
  return text.charAt(0).toLowerCase() + text.slice(1);
}
