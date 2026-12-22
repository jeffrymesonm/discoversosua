/**
 * bus-summary.mjs — The departures of a Caribe Tours destination, and the destination in a few words.
 * Apart from bus-times.mjs so the frequently asked questions can use them too.
 */
import { formatDop, formatTime } from './format.mjs';
import { ui } from './i18n/ui.mjs';

/**
 * The departures of a destination, ready to print.
 * @param {object} destination - One of BUSES.destinations.
 * @returns {Array<{leaves: string, arrives: string, fare: number}>} One per bus.
 */
export function departuresOf(destination) {
  return destination.departures.map((row) => {
    const [leaves, arrives, fare] = row.split(' ');
    return { leaves: formatTime(leaves), arrives: formatTime(arrives), fare: Number(fare) };
  });
}

/**
 * A destination in a few words.
 * @param {object} destination - One of BUSES.destinations.
 * @param {string} lang - Language code.
 * @returns {{fare: string, buses: string, count: number, first: string, last: string}} Its fare
 *   ("RD$600–650" when it depends on the bus), how many buses there are and between what times: in a
 *   phrase, and each part.
 */
export function busSummary(destination, lang) {
  const rows = departuresOf(destination);
  const fares = [...new Set(rows.map((r) => r.fare))].sort((a, b) => a - b);
  const count = rows.length;
  const first = rows[0].leaves;
  const last = rows[count - 1].leaves;
  return {
    fare: fares.length > 1 ? `${formatDop(fares[0])}–${fares[fares.length - 1]}` : formatDop(fares[0]),
    buses: ui('buses.summary', lang).replace('{n}', count).replace('{first}', first).replace('{last}', last),
    count, first, last,
  };
}
