/**
 * music.mjs — Where there is live music in Sosúa each week, and the places that host it.
 *
 * The nights come from Paso Dominican, a local guide (24 November 2025), read 2026-12-22; those of
 * The Finish Line also from Wanderlog. The guide is a year old and bands change, so the page says
 * where the nights come from and asks to check before going (music.note). The clubs of Pedro
 * Clisante street are left out on purpose (the user agreed, 2026-12-22).
 */

const PASO = { url: 'https://pasodominican.com/live-music-sosua/', checked: '2026-12-22' };
const TNC = { url: 'https://travelnorthcoastdr.com/where-to-eat.html', checked: '2026-12-22' };
const C21 = { url: 'https://c21perdomo.com/hard-rock-cafe-puerto-plata-sosua', checked: '2026-12-22' };
const WANDERLOG = { url: 'https://wanderlog.com/place/details/11031225/mikes-finish-line-bar', checked: '2026-12-22' };

/** `type`: schema.org type, from what the sources say each place is. */
export const VENUES = [
  {
    id: 'castaways',
    name: 'Castaway’s Clubhouse & Eatery',
    type: 'Restaurant',
    description: {
      en: 'A big clubhouse in the Casa Linda community, where many expats meet. The bands play classic rock.',
      es: 'Un club amplio en la comunidad Casa Linda, punto de encuentro de muchos extranjeros residentes. Las bandas tocan rock clásico.',
    },
    sources: [PASO],
  },
  {
    id: 'finish-line',
    name: 'The Finish Line',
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
    type: 'BarOrPub',
    description: {
      en: 'An open-air bar near the main street. The music usually starts around 7 PM.',
      es: 'Un bar al aire libre cerca de la calle principal. La música suele empezar a eso de las 7 de la noche.',
    },
    sources: [PASO],
  },
];

/** Live-music nights by weekday (0 = Sunday), one entry per place and night, in week order. */
export const NIGHTS = [
  { day: 3, venue: 'castaways' },
  { day: 3, venue: 'finish-line' },
  { day: 5, venue: 'hard-rock' },
  { day: 5, venue: 'voramar' },
  { day: 6, venue: 'hard-rock' },
  { day: 6, venue: 'smileys' },
  { day: 6, venue: 'finish-line' },
];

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
