/**
 * restaurants.mjs — Where to eat in Sosúa: the top 5 of the guides and the places the user adds.
 *
 * Method: the open restaurants named by the most of five guides read on 2026-12-22 (Restaurant
 * Guru, Century 21 Perdomo, Gio in the DR, Travel North Coast and Find My Food Stu). Waterfront and
 * Casa Veintiuno are in all five and NLB in four. Several are in three: the tie goes to the best
 * rating on Restaurant Guru, then to the most votes there. Each line says only what the guides say.
 *
 * OTHER_PLACES are the places the user asked for on 2026-12-29: local food, and more places. They have
 * blocks of their own, because the top 5 says that it comes from the guides. Google Maps writes
 * “Hispanola Diners Club” and “D' Tony Yaroa”.
 *
 * `map` is the Google Maps search of the place (src/maps.mjs), opened on 2026-12-22 (those of
 * OTHER_PLACES, on 2026-12-29).
 */

const RG = { url: 'https://restaurantguru.com/Sosua', checked: '2026-12-22' };
const C21 = { url: 'https://c21perdomo.com/blog/where-to-eat-in-sosua-dominican-republic/', checked: '2026-12-22' };
const GIO = { url: 'https://www.giointhedr.com/blog/best-restaurants-sosua', checked: '2026-12-22' };
const TNC = { url: 'https://travelnorthcoastdr.com/where-to-eat.html', checked: '2026-12-22' };
const FOODSTU = { url: 'https://findmyfoodstu.com/best-upscale-restaurants-cabarete-sosua/', checked: '2026-12-22' };
/** Read again for the places added that day. */
const checked = '2026-12-29';
const USER = { by: 'user', checked };

export const RANKING = {
  kind: 'guides',
  label: {
    en: 'Based on Restaurant Guru and local food guides, December 2026',
    es: 'Según Restaurant Guru y guías gastronómicas locales, diciembre de 2026',
  },
  url: 'https://restaurantguru.com/Sosua',
  checked: '2026-12-22',
};

export const RESTAURANTS = [
  {
    id: 'waterfront-playa-alicia',
    name: 'Waterfront Playa Alicia',
    map: { query: 'Waterfront Playa Alicia Sosúa', kind: 'phone' },
    cuisine: { en: 'Seafood', es: 'Pescados y mariscos' },
    why: {
      en: 'It sits above Playa Alicia and looks west over the bay, so sunset is the hour to be here. The menu mixes seafood with Dominican and American dishes.',
      es: 'Está justo encima de Playa Alicia y mira al oeste sobre la bahía, así que la mejor hora es el atardecer. La carta combina mariscos con platos dominicanos y americanos.',
    },
    sources: [RG, C21, GIO, TNC, FOODSTU],
  },
  {
    id: 'casa-veintiuno',
    name: 'Casa Veintiuno',
    map: { query: 'Casa Veintiuno Sosúa', kind: 'phone' },
    cuisine: { en: 'European', es: 'Europea' },
    why: {
      en: 'The dining room of a boutique hotel opened by a Belgian couple. The menu changes daily with what is fresh, and it is the place for a special dinner. Book ahead in high season.',
      es: 'El comedor de un hotel boutique que abrió una pareja belga. La carta cambia cada día según lo que haya fresco, y es el sitio para una cena especial. En temporada alta, reserva antes.',
    },
    sources: [RG, C21, GIO, TNC, FOODSTU],
  },
  {
    id: 'nlb',
    name: 'NLB (Nelson’s Lounge & Bistro)',
    map: { query: 'NLB Nelson’s Lounge & Bistro Sosúa' },
    cuisine: { en: 'Pizza and bistro food', es: 'Pizza y cocina de bistró' },
    why: {
      en: 'Just east of the center, with pizza, a long menu and a play area where the children stay busy while you eat.',
      es: 'Un poco al este del centro, con pizza, una carta larga y un área de juegos para que los niños se entretengan mientras comes.',
    },
    sources: [RG, C21, GIO, TNC],
  },
  {
    id: 'restaurant-maria',
    name: 'Restaurant Maria',
    map: { query: 'Restaurant Maria Sosúa Ocean Village' },
    cuisine: { en: 'Mexican and international', es: 'Mexicana e internacional' },
    why: {
      en: 'Inside Sosúa Ocean Village, on a terrace facing the Atlantic and Mount Isabel de Torres.',
      es: 'Dentro de Sosúa Ocean Village, en una terraza frente al Atlántico y al monte Isabel de Torres.',
    },
    sources: [RG, C21, TNC],
  },
  {
    id: 'dolci-e-sapori',
    name: 'Dolci e Sapori',
    map: { query: 'Dolci e Sapori Sosúa' },
    cuisine: { en: 'Italian bakery and kitchen', es: 'Pastelería y cocina italiana' },
    why: {
      en: 'On Pedro Clisante street, a bakery and a restaurant in one: pastries and coffee in the morning, pizza and dinner later on.',
      es: 'En la calle Pedro Clisante, pastelería y restaurante a la vez: dulces y café por la mañana, pizza y cena más tarde.',
    },
    sources: [RG, GIO, TNC],
  },
];

/** Local food, added by the user. */
const LOCAL_RESTAURANTS = [
  {
    id: 'tony-yaroa',
    name: 'Tony Yaroa',
    map: { query: 'Tony Yaroa Sosúa' },
    cuisine: { en: 'Yaroa and burgers', es: 'Yaroa y hamburguesas' },
    why: {
      en: 'Fast food for the night: it opens in the evening. Order the yaroa, fries or mashed plantain with meat and cheese on top, which Dominicans eat on the street after going out. It also makes burgers, quesadillas and burritos.',
      es: 'Comida rápida para la noche: abre cuando cae el sol. Pide la yaroa, papas fritas o puré de plátano con carne y queso por encima, lo que se come en la calle después de salir. También hace hamburguesas, quesadillas y burritos.',
    },
    sources: [
      USER,
      { url: 'https://www.google.com/maps/search/?api=1&query=Tony%20Yaroa%20Sos%C3%BAa', checked },
      { url: 'https://en.wikipedia.org/wiki/Yaroa', checked },
    ],
  },
  {
    id: 'copa-cabana',
    name: 'Copa Cabana Bar Lounge',
    map: { query: 'Copa Cabana Bar Lounge Sosúa' },
    cuisine: { en: 'Dominican', es: 'Dominicana' },
    why: {
      en: 'A Dominican restaurant where you can try sancocho, the country’s stew of meat and root vegetables. There are also soups and shrimp.',
      es: 'Un restaurante dominicano donde probar el sancocho, el guiso de carne y víveres del país. También hay sopas y camarones.',
    },
    sources: [
      USER,
      { url: 'https://www.google.com/maps/search/?api=1&query=Copa%20Cabana%20Bar%20Lounge%20Sos%C3%BAa', checked },
      { url: 'https://en.wikipedia.org/wiki/Sancocho', checked },
    ],
  },
];

/** Other places to eat that the user adds. */
const MORE_RESTAURANTS = [
  {
    id: 'margot',
    name: 'Margot Restaurant',
    map: { query: 'Margot Restaurant Sosúa' },
    cuisine: { en: 'Sushi, pizza and pasta', es: 'Sushi, pizza y pasta' },
    why: {
      en: 'Just off Dr. Alejo Martínez street, in El Batey, with an indoor dining room and a terrace. One menu covers sushi, pizza, fresh pasta and seafood, so everyone at the table finds something.',
      es: 'Junto a la calle Dr. Alejo Martínez, en El Batey, con salón interior y terraza. La misma carta trae sushi, pizza, pasta fresca y mariscos, así que cada uno pide lo que le gusta.',
    },
    sources: [
      USER, { ...C21, checked },
      { url: 'https://joinpearl.co/restaurants/sosua/margot-restaurante', checked },
      { url: 'https://wanderlog.com/place/details/2804831/margot-restaurant', checked },
    ],
  },
  {
    id: 'hispaniola-diners-club',
    name: 'Hispaniola Diners Club',
    map: { query: 'Hispaniola Diners Club Sosúa' },
    cuisine: { en: 'International', es: 'Internacional' },
    why: {
      en: 'Up on the hill of Residencial Hispaniola, at the east end of Sosúa, with a view of the town and the sea. International cooking, and a place for dinner more than for lunch.',
      es: 'En lo alto del Residencial Hispaniola, en el extremo este de Sosúa, con vista al pueblo y al mar. Cocina internacional, y un sitio más de cena que de almuerzo.',
    },
    sources: [
      USER, { ...TNC, checked }, { ...GIO, checked },
      { url: 'https://wanderlog.com/place/details/2804825/hispanola-diners-club', checked },
    ],
  },
];

/** The places under the top 5, by block, in the order of the page (titles: eat.<id>Title). */
export const OTHER_PLACES = [{ id: 'local', places: LOCAL_RESTAURANTS }, { id: 'more', places: MORE_RESTAURANTS }];

/** Every place to eat, in the order of the page. */
export const ALL_RESTAURANTS = [...RESTAURANTS, ...OTHER_PLACES.flatMap((g) => g.places)];
