/**
 * excursions.mjs — The five excursions of the guide (City Tour, Punta Rusia, Damajagua, horseback
 * riding and private catamarans), with their prices: SG Caribbean's own. Discover Cabarete adds US$5
 * per person to them, and this guide does not (the user confirmed the difference on 2026-12-27).
 *
 * Source: sgcaribbeantransfertours llms.txt and excursions.html, checked 2026-12-20. Damajagua: added
 * on 2026-12-27 with the prices of that day; its minimum age and its last tour are the user's (SG
 * Caribbean's page said 8 years that day). `option` is an extra with its own price for each group
 * (`optionUsd`): there, the zipline.
 * Each excursion links to the site that books it (the user's decision, 2026-12-22): the private
 * catamaran to popcatamarantours.com, where each boat has its own page, and the other four to
 * their card on caribbeansgtransferstours.com, which has the same prices.
 * Only catamarans are listed (the user asked for "los catamaranes", not the yachts), and nothing
 * about the boats beyond this table. No deposits or payment methods: those belong to booking.
 * Photo alt texts live in media.mjs, next to the file they describe.
 */

const SG = [{ by: 'internal', note: 'sgcaribbeantransfertours llms.txt + excursions.html', checked: '2026-12-20' }];
const DAMAJAGUA = [{ ...SG[0], checked: '2026-12-27' }, { by: 'user', checked: '2026-12-27' }];

const POP = 'https://popcatamarantours.com';
const POP_NAME = 'Pop Catamaran Tours';
const SG_NAME = 'SG Caribbean';

/**
 * Where SG Caribbean books an excursion: its card on that site's excursions page.
 * @param {string} anchor - The card's id there.
 * @returns {{site: string, url: {en: string, es: string}}}
 */
const onSg = (anchor) => ({
  site: SG_NAME,
  url: {
    en: `https://caribbeansgtransferstours.com/excursions.html#${anchor}`,
    es: `https://caribbeansgtransferstours.com/es/excursions.html#${anchor}`,
  },
});

/** A name that is the same in both languages. */
const same = (name) => ({ en: name, es: name });

const PICKUP = {
  en: 'Pickup at your hotel in Sosúa and the ride back included',
  es: 'Recogida en tu hotel de Sosúa y regreso incluidos',
};

const PER_PERSON = { en: 'Price per person, by group size', es: 'Precio por persona, según el tamaño del grupo' };

/** Group-size labels shared by the per-person tables. */
const GROUP = {
  '1-2': { en: '1–2 people', es: '1–2 personas' },
  '3-5': { en: '3–5 people', es: '3–5 personas' },
  '6-14': { en: '6–14 people', es: '6–14 personas' },
  '15-50': { en: '15–50 people', es: '15–50 personas' },
  '4': { en: '4 people', es: '4 personas' },
  '5-10': { en: '5–10 people', es: '5–10 personas' },
  '11-50': { en: '11–50 people', es: '11–50 personas' },
};

export const EXCURSIONS = [
  {
    id: 'city-tour',
    name: { en: 'Puerto Plata City Tour', es: 'City Tour por Puerto Plata' },
    summary: {
      en: 'A guided day in Puerto Plata, the city next to Sosúa, that ends with free time on the sand at Playa Dorada.',
      es: 'Un día con guía por Puerto Plata, la ciudad vecina de Sosúa, que termina con tiempo libre en la arena de Playa Dorada.',
    },
    facts: [
      { en: 'With a guide', es: 'Con guía' },
      { en: 'Ends with free time at Playa Dorada', es: 'Termina con tiempo libre en Playa Dorada' },
      PICKUP,
    ],
    photo: { src: 'assets/img/excursions/city-tour.webp' },
    priceUnit: PER_PERSON,
    prices: [
      { group: GROUP['1-2'], usd: 30 },
      { group: GROUP['3-5'], usd: 20 },
      { group: GROUP['6-14'], usd: 15 },
      { group: GROUP['15-50'], usd: 12 },
    ],
    from: { usd: 12, condition: { en: 'per person, groups of 15+', es: 'por persona, grupos de 15 o más' } },
    booking: onSg('tour-city'),
    sources: SG,
  },
  {
    id: 'punta-rusia',
    name: { en: 'Punta Rusia & Cayo Arena', es: 'Punta Rusia y Cayo Arena' },
    summary: {
      en: 'From Punta Rusia, a boat takes you to Cayo Arena, a sandbar surrounded by sea and reef. It fills the whole day.',
      es: 'Desde Punta Rusia, un barco te lleva a Cayo Arena, un banco de arena rodeado de mar y arrecife. Ocupa el día entero.',
    },
    facts: [
      { en: 'Full day, 8:00 AM to 5:30 PM', es: 'Día completo, de 8:00 AM a 5:30 PM' },
      { en: 'Dominican buffet lunch and drinks included', es: 'Almuerzo buffet dominicano y bebidas incluidos' },
      { en: 'From 4 people', es: 'Desde 4 personas' },
      PICKUP,
    ],
    photo: { src: 'assets/img/excursions/punta-rusia.webp' },
    priceUnit: PER_PERSON,
    prices: [
      { group: GROUP['4'], usd: 123.95 },
      { group: GROUP['5-10'], usd: 100 },
      { group: GROUP['11-50'], usd: 85 },
    ],
    from: { usd: 85, condition: { en: 'per person, groups of 11+', es: 'por persona, grupos de 11 o más' } },
    booking: onSg('exc1'),
    sources: SG,
  },
  {
    id: 'damajagua',
    name: { en: 'Damajagua Waterfalls', es: 'Charcos de Damajagua' },
    summary: {
      en: 'A river inside a narrow canyon: you go up on foot with a guide and come down through the water. The zipline over the trees is optional.',
      es: 'Un río dentro de un cañón estrecho: subes a pie con un guía y bajas por el agua. El zipline (tirolina) sobre los árboles es opcional.',
    },
    facts: [
      { en: 'Minimum age: 12', es: 'Edad mínima: 12 años' },
      { en: 'The last tour leaves at 3 PM', es: 'El último tour sale a las 3 PM' },
      { en: 'Buffet lunch at the falls and water on the way included', es: 'Almuerzo buffet en las cascadas y agua en el camino incluidos' },
      PICKUP,
    ],
    photo: { src: 'assets/img/excursions/damajagua.webp' },
    priceUnit: PER_PERSON,
    option: { without: { en: 'Without zipline', es: 'Sin zipline' }, with: { en: 'With zipline', es: 'Con zipline' } },
    prices: [
      { group: GROUP['1-2'], usd: 100, optionUsd: 120 },
      { group: GROUP['3-5'], usd: 75, optionUsd: 100 },
      { group: GROUP['6-14'], usd: 65, optionUsd: 80 },
      { group: GROUP['15-50'], usd: 50, optionUsd: 70 },
    ],
    from: { usd: 50, condition: { en: 'per person, groups of 15+', es: 'por persona, grupos de 15 o más' } },
    booking: onSg('tour-damajagua'),
    sources: DAMAJAGUA,
  },
  {
    id: 'horseback',
    name: { en: 'Horseback Riding', es: 'Cabalgata' },
    summary: {
      en: 'On horseback through the countryside and along the beach, until the horses step into the water.',
      es: 'A caballo por el campo y por la playa, hasta que los caballos entran en el agua.',
    },
    facts: [
      { en: '1 h 30 ride', es: 'Paseo de 1 h 30' },
      { en: 'Shared with other visitors', es: 'Compartida con otros visitantes' },
      PICKUP,
    ],
    photo: { src: 'assets/img/excursions/horseback.webp' },
    priceUnit: PER_PERSON,
    prices: [
      { group: GROUP['1-2'], usd: 85 },
      { group: GROUP['3-5'], usd: 70 },
      { group: GROUP['6-14'], usd: 65 },
      { group: GROUP['15-50'], usd: 60 },
    ],
    from: { usd: 60, condition: { en: 'per person, groups of 15+', es: 'por persona, grupos de 15 o más' } },
    booking: onSg('tour-horse'),
    sources: SG,
  },
  {
    id: 'catamaran',
    name: { en: 'Private Catamaran', es: 'Catamarán privado' },
    summary: {
      en: 'It leaves from Sosúa’s own beach: four hours at sea with the whole boat for your group.',
      es: 'Sale de la misma playa de Sosúa: cuatro horas en el mar con el barco entero para tu grupo.',
    },
    facts: [
      { en: '4 hours from Sosúa beach', es: '4 horas desde la playa de Sosúa' },
      { en: 'Only your group on board', es: 'Solo tu grupo a bordo' },
      { en: 'Snorkeling included', es: 'Snorkel incluido' },
      { en: 'Transport to the beach not included', es: 'Transporte hasta la playa no incluido' },
    ],
    photo: { src: 'assets/img/excursions/boat-ocean-king.webp' },
    priceUnit: { en: 'Price for the whole boat', es: 'Precio por el barco entero' },
    prices: [],
    boats: [
      { name: same('The Ocean King IV'), usd: 1000, included: 15, extraUsd: 45, photo: { src: 'assets/img/excursions/boat-ocean-king.webp' },
        url: { en: `${POP}/boats/ocean-king-iv/`, es: `${POP}/es/barcos/ocean-king-iv/` } },
      { name: same('Fountaine Pajot 43 ft'), usd: 1100, included: 15, extraUsd: 25, photo: { src: 'assets/img/excursions/boat-fp43.webp' },
        url: { en: `${POP}/boats/fountaine-pajot-43/`, es: `${POP}/es/barcos/fountaine-pajot-43/` } },
      { name: same('Libreterre 52 ft'), usd: 1250, included: 20, extraUsd: 25, photo: { src: 'assets/img/excursions/boat-libreterre.webp' },
        url: { en: `${POP}/boats/libreterre-52/`, es: `${POP}/es/barcos/libreterre-52/` } },
      { name: { en: 'Blue Sky (with jacuzzi)', es: 'Blue Sky (con jacuzzi)' }, usd: 1300, included: 15, extraUsd: 30, photo: { src: 'assets/img/excursions/boat-cat-jacuzzi.webp' },
        url: { en: `${POP}/boats/catamaran-with-jacuzzi/`, es: `${POP}/es/barcos/catamaran-con-jacuzzi/` } },
    ],
    from: { usd: 1000, condition: { en: 'whole boat, up to 15 people', es: 'barco entero, hasta 15 personas' } },
    booking: { site: POP_NAME, url: { en: `${POP}/catamaran-sosua/`, es: `${POP}/es/catamaran-sosua/` } },
    sources: SG,
  },
];
