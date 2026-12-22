/**
 * music.mjs — Where there is live music in Sosúa each week, and the places that host it.
 *
 * The nights come from Paso Dominican, a local guide (24 November 2025), read 2026-12-22; those of
 * The Finish Line also from Wanderlog. The guide is a year old and bands change, so the page says
 * where the nights come from and asks to check before going (music.note). The clubs of Pedro
 * Clisante street are left out on purpose (the user agreed, 2026-12-22).
 *
 * Castaway’s, which that guide put on Wednesday, is now called Chill & Grill (its customers’ reviews
 * on Google Maps say so). Its website promises live music nights, but its calendar had none up to
 * February 2027 when it was read on 2026-12-22, so it stays among the places with no night of its own.
 *
 * `map` is the Google Maps search of each place (src/maps.mjs), opened on 2026-12-22.
 */

const PASO = { url: 'https://pasodominican.com/live-music-sosua/', checked: '2026-12-22' };
const TNC = { url: 'https://travelnorthcoastdr.com/where-to-eat.html', checked: '2026-12-22' };
const C21 = { url: 'https://c21perdomo.com/hard-rock-cafe-puerto-plata-sosua', checked: '2026-12-22' };
const WANDERLOG = { url: 'https://wanderlog.com/place/details/11031225/mikes-finish-line-bar', checked: '2026-12-22' };
const CHILL = { url: 'https://buyincasalinda.com/chill-grill-bar-eatery/', checked: '2026-12-22' };
const CHILL_CALENDAR = { url: 'https://buyincasalinda.com/casa-linda-events/', checked: '2026-12-22' };
const CHILL_MAP = { url: 'https://www.google.com/maps/search/?api=1&query=Chill%20%26%20Grill%20Bar%20and%20Eatery%2C%20Carretera%20el%20Choco%20Sosua', checked: '2026-12-22' };

/** `type`: schema.org type, from what the sources say each place is. */
export const VENUES = [
  {
    id: 'finish-line',
    name: 'The Finish Line',
    map: { query: 'Mike’s Finish Line Bar Sosúa' },
    type: 'BarOrPub',
    description: {
      en: 'A small bar where Canadians and long-time residents gather, close enough to the musician to ask for a song.',
      es: 'Un bar pequeño donde se juntan canadienses y residentes de años, tan cerca del músico que puedes pedirle una canción.',
    },
    sources: [PASO, WANDERLOG],
  },
  {
    id: 'hard-rock',
    name: 'Hard Rock Cafe Sosúa',
    map: { query: 'Hard Rock Cafe Sosúa' },
    type: 'Restaurant',
    description: {
      en: 'The biggest stage in town, in El Batey. It opened in August 2025 and has two floors, with touring bands, local rock groups and tribute shows.',
      es: 'El escenario más grande del pueblo, en El Batey. Abrió en agosto de 2025 y tiene dos pisos, con bandas de gira, grupos locales de rock y tributos.',
    },
    sources: [PASO, TNC, C21],
  },
  {
    id: 'voramar',
    name: 'Hotel Voramar',
    map: { query: 'Hotel Voramar Sosúa', kind: 'phone' },
    type: 'Hotel',
    description: {
      en: 'Rock and pop covers beside the pool of a hotel with German owners, usually with a barbecue: more dinner with music than a concert.',
      es: 'Versiones de rock y pop junto a la piscina de un hotel de dueños alemanes, casi siempre con barbacoa: más una cena con música que un concierto.',
    },
    sources: [PASO],
  },
  {
    id: 'smileys',
    name: 'Smiley’s Bar',
    map: { query: 'Smiley’s Courtyard Bar Sosúa', kind: 'spot' },
    type: 'BarOrPub',
    description: {
      en: 'An open-air bar near the main street. The music usually starts around 7 PM.',
      es: 'Un bar al aire libre cerca de la calle principal. La música suele empezar a eso de las 7 de la noche.',
    },
    sources: [PASO],
  },
  {
    id: 'chill-and-grill',
    name: 'Chill & Grill',
    // With its address: with only the community's name, Google Maps sometimes gives a list.
    map: { query: 'Chill & Grill Bar and Eatery, Carretera el Choco Sosua' },
    type: 'Restaurant',
    description: {
      en: 'The bar and restaurant of the Casa Linda community, called Castaway’s until not long ago, with tables outside and an air-conditioned room. Its website promises live music nights but its calendar gives no dates, so call before you go.',
      es: 'El bar y restaurante de la comunidad Casa Linda, que hasta hace poco se llamaba Castaway’s, con mesas fuera y un salón con aire acondicionado. Su web anuncia noches de música en vivo, pero su calendario no da fechas: llama antes de ir.',
    },
    sources: [CHILL, CHILL_CALENDAR, CHILL_MAP],
  },
];

/** Live-music nights by weekday (0 = Sunday), one entry per place and night, in week order. */
export const NIGHTS = [
  { day: 3, venue: 'finish-line' },
  { day: 5, venue: 'hard-rock' },
  { day: 5, venue: 'voramar' },
  { day: 6, venue: 'hard-rock' },
  { day: 6, venue: 'smileys' },
  { day: 6, venue: 'finish-line' },
];

/**
 * The weekdays with music at a place.
 * @param {string} venueId - Venue id.
 * @returns {number[]} Weekdays, 0 = Sunday; none for a place with no fixed night.
 */
export function venueDays(venueId) {
  return NIGHTS.filter((n) => n.venue === venueId).map((n) => n.day);
}

/**
 * The week as days, each with its places: [{day: 3, venues: [venue, venue]}, …].
 * @returns {Array<{day: number, venues: object[]}>} Days with music, in week order.
 */
export function musicDays() {
  return [...new Set(NIGHTS.map((n) => n.day))].map((day) => ({
    day, venues: NIGHTS.filter((n) => n.day === day).map((n) => VENUES.find((v) => v.id === n.venue)),
  }));
}

/** Weekday names, Sunday first. */
export const DAY_NAMES = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  es: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
};
