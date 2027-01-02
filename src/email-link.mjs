/**
 * email-link.mjs — The guide's email address, as a link. Wherever it appears, pressing it opens the popup
 * with the form to write to us (writeDialog in components.mjs, assets/js/write.js), by decision of the
 * user (2027-01-01). Without that script it is a plain mailto: link, and its address can always be copied.
 */
import { esc, attr } from '../tools/lib/html.mjs';
import { EMAIL } from './site.mjs';

/**
 * @param {{className?: string, excursion?: {value: string, name: string, message: string}}} [options] -
 *   className: class of the link; excursion: what the popup asks about when the address is next to an
 *   excursion: value: its name in Spanish, for the user; name: in the language of the page; message:
 *   the message already begun.
 * @returns {string} The link.
 */
export function emailLink({ className, excursion } = {}) {
  const about = excursion ? ` data-excursion="${attr(excursion.value)}" data-name="${attr(excursion.name)}" data-message="${attr(excursion.message)}"` : '';
  return `<a${className ? ` class="${attr(className)}"` : ''} href="mailto:${attr(EMAIL)}" aria-haspopup="dialog" data-write-open${about}>${esc(EMAIL)}</a>`;
}
