/**
 * transport.mjs — How to get around Sosúa and beyond, in three groups: public transport, private
 * taxi, and long-distance buses. Each entry says only what the cited pages say; what the user told
 * about transport in Cabarete is not claimed for Sosúa.
 * `price` stays null until the user sends the fares; the page shows no price meanwhile. The fares of
 * the shared cars and the guaguas are in routes.mjs.
 */

const DRR = { url: 'https://drrevealed.com/blog/travel-guides/sos-a-travel-guide-2026-everything-you-need-to-know-before-you-go', checked: '2026-12-22' };
const USER = { by: 'user', checked: '2026-12-22' };
const WIKIVOYAGE = { url: 'https://en.wikivoyage.org/wiki/Sosua', checked: '2026-12-22' };

/** Groups, in page order. */
export const TRANSPORT_GROUPS = ['public', 'private', 'intercity'];

/** The line above the options: the center is walkable. */
export const TRANSPORT_NOTE = {
  id: 'walkable',
  body: {
    en: 'The center of Sosúa is small enough to cover on foot. For anything farther, you have these options.',
    es: 'El centro de Sosúa es pequeño y se recorre a pie. Para ir más lejos, tienes estas opciones.',
  },
  sources: [DRR, WIKIVOYAGE],
};

export const TRANSPORT = [
  {
    id: 'guagua',
    group: 'public',
    name: { en: 'Guaguas (minibuses)', es: 'Guaguas (minibuses)' },
    body: {
      en: 'Shared vans on the highway between Puerto Plata and Río San Juan, with Cabarete on the way. Wave one down on the main road, and have small bills ready. They fill up, so expect to sit close.',
      es: 'Vans compartidas por la carretera entre Puerto Plata y Río San Juan, que pasan por Cabarete. Haz señas en la carretera principal y ten a mano billetes pequeños. Van llenas, así que se viaja apretado.',
    },
    price: null,
    sources: [DRR, WIKIVOYAGE],
  },
  {
    id: 'carrito',
    group: 'public',
    name: { en: 'Carros públicos (shared cars)', es: 'Carros públicos' },
    body: {
      en: 'Cars that run along the same main road and pick up passengers on the way. You flag them down, like a guagua. Each one takes 6 passengers, 4 in the back and 2 in the front; pay for both front seats if you want room.',
      es: 'Carros que recorren la misma carretera y recogen pasajeros por el camino. Se paran con la mano, igual que una guagua. En cada uno van 6 pasajeros, 4 atrás y 2 delante; paga los dos puestos de delante si quieres ir cómodo.',
    },
    price: null,
    sources: [WIKIVOYAGE, USER],
  },
  {
    id: 'motoconcho',
    group: 'public',
    name: { en: 'Motoconchos (motorbike taxis)', es: 'Motoconchos (motos taxi)' },
    body: {
      en: 'You ride behind the driver, for short trips in town. Settle the price before you get on, and don’t count on a helmet: they rarely offer one.',
      es: 'Vas detrás del conductor, para trayectos cortos dentro del pueblo. Fija el precio antes de montarte y no cuentes con un casco: casi nunca lo ofrecen.',
    },
    price: null,
    sources: [DRR, WIKIVOYAGE],
  },
  {
    id: 'taxi',
    group: 'private',
    name: { en: 'Taxi', es: 'Taxi' },
    body: {
      en: 'The easy way to reach Cabarete, about 15 minutes away, or the Puerto Plata airport, 15 to 20 minutes away. The fare is always agreed before the ride.',
      es: 'La forma más cómoda de llegar a Cabarete, a unos 15 minutos, o al aeropuerto de Puerto Plata, a entre 15 y 20 minutos. El precio siempre se acuerda antes de salir.',
    },
    price: null,
    sources: [DRR],
  },
  {
    id: 'caribe-tours',
    group: 'intercity',
    name: { en: 'Caribe Tours', es: 'Caribe Tours' },
    body: {
      en: 'Long-distance buses between Sosúa and Santo Domingo, by way of Puerto Plata and Santiago, in about 5 hours. The station is on the highway, a walk of 10 to 15 minutes from town. The air conditioning is strong, so bring something warm.',
      es: 'Autobuses de larga distancia entre Sosúa y Santo Domingo, que pasan por Puerto Plata y Santiago, en unas 5 horas. La estación está en la carretera, a entre 10 y 15 minutos a pie del pueblo. El aire acondicionado es fuerte: lleva un abrigo.',
    },
    price: null,
    sources: [WIKIVOYAGE],
  },
];
