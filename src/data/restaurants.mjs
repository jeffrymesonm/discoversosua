/**
 * restaurants.mjs — The top 5 restaurants of Sosúa.
 *
 * Method: the open restaurants named by the most of five guides read on 2026-12-22 (Restaurant
 * Guru, Century 21 Perdomo, Gio in the DR, Travel North Coast and Find My Food Stu). Waterfront and
 * Casa Veintiuno are in all five and NLB in four. Several are in three: the tie goes to the best
 * rating on Restaurant Guru, then to the most votes there. Each line says only what the guides say.
 *
 * `map` is the Google Maps search of the place (src/maps.mjs), opened on 2026-12-22.
 */

const RG = { url: 'https://restaurantguru.com/Sosua', checked: '2026-12-22' };
const C21 = { url: 'https://c21perdomo.com/blog/where-to-eat-in-sosua-dominican-republic/', checked: '2026-12-22' };
const GIO = { url: 'https://www.giointhedr.com/blog/best-restaurants-sosua', checked: '2026-12-22' };
const TNC = { url: 'https://travelnorthcoastdr.com/where-to-eat.html', checked: '2026-12-22' };
const FOODSTU = { url: 'https://findmyfoodstu.com/best-upscale-restaurants-cabarete-sosua/', checked: '2026-12-22' };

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
