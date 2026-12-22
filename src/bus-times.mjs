/**
 * bus-times.mjs — The Caribe Tours buses from Sosúa on /getting-around/: how to take one, and each
 * destination with its fare and, folded, all its departures.
 */
import { esc, attr } from '../tools/lib/html.mjs';
import { dateLine } from './components.mjs';
import { BUSES } from './data/buses.mjs';
import { formatDop, formatTime } from './format.mjs';
import { ui } from './i18n/ui.mjs';
import { t } from './text.mjs';

/** The departures of a destination, ready to print. */
const departuresOf = (destination) => destination.departures.map((row) => {
  const [leaves, arrives, fare] = row.split(' ');
  return { leaves: formatTime(leaves), arrives: formatTime(arrives), fare: Number(fare) };
});

/**
 * A destination in a few words.
 * @param {object} destination - One of BUSES.destinations.
 * @param {string} lang - Language code.
 * @returns {{fare: string, buses: string}} Its fare ("RD$600–650" when it depends on the bus) and how
 *   many buses there are and between what times.
 */
export function busSummary(destination, lang) {
  const rows = departuresOf(destination);
  const fares = [...new Set(rows.map((r) => r.fare))].sort((a, b) => a - b);
  return {
    fare: fares.length > 1 ? `${formatDop(fares[0])}–${fares[fares.length - 1]}` : formatDop(fares[0]),
    buses: ui('buses.summary', lang).replace('{n}', rows.length).replace('{first}', rows[0].leaves).replace('{last}', rows[rows.length - 1].leaves),
  };
}

/** One destination, with its departures folded. */
function destinationBlock(destination, lang) {
  const { fare, buses } = busSummary(destination, lang);
  const rows = departuresOf(destination).map((r) => `<tr><th scope="row">${r.leaves}</th><td>${r.arrives}</td><td>${formatDop(r.fare)}</td></tr>`).join('\n              ');
  const head = ['buses.leaves', 'buses.arrives', 'buses.fare'].map((key) => `<th scope="col">${esc(ui(key, lang))}</th>`).join('');
  return `<details class="bus card" id="${attr(destination.id)}">
          <summary class="bus__summary">
            <span class="bus__name display">${esc(t(destination.name, lang))}</span>
            <span class="bus__meta"><strong>${fare}</strong> · ${esc(buses)}</span>
          </summary>
          <table class="price-table">
            <thead><tr>${head}</tr></thead>
            <tbody>
              ${rows}
            </tbody>
          </table>
        </details>`;
}

/**
 * The section.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
export function busTimes(lang) {
  const link = (url, key) => `<a href="${attr(url)}" rel="noopener">${esc(ui(key, lang))}</a>`;
  return `<section class="block container" id="buses" aria-labelledby="buses-title">
      <h2 class="block__title display" id="buses-title" data-words>${esc(ui('buses.title', lang))}</h2>
      <p class="block__text">${esc(ui('buses.text', lang))}</p>
      <p class="block__text source-link">${esc(ui('buses.where', lang))} ${link(BUSES.map, 'route.map')}</p>
      <div class="buses">
        ${BUSES.destinations.map((d) => destinationBlock(d, lang)).join('\n        ')}
      </div>
      <p class="block__text">${esc(ui('buses.bypass', lang))}</p>
      <p class="source-note">${dateLine('buses.checked', BUSES.checked, lang)} ${link(BUSES.site, 'buses.site')}</p>
    </section>`;
}
