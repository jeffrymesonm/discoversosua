/**
 * place.mjs — Sosúa itself, as search engines and AI assistants know it: the town, its province
 * and country, its coordinates and its entries in Wikipedia and Wikidata. The JSON-LD of every
 * page says the page is about this place, so answer engines tie the guide to the right town.
 *
 * Coordinates and id: Wikidata; the bay and its reefs: Wikipedia and Go Dominican Republic, the
 * country's tourism site. All read 2026-12-22.
 */

const WIKIPEDIA = 'https://en.wikipedia.org/wiki/Sos%C3%BAa';
const WIKIDATA = 'https://www.wikidata.org/wiki/Q1639488';

export const SOSUA = {
  id: 'sosua',
  name: 'Sosúa',
  province: 'Puerto Plata',
  country: { code: 'DO', name: { en: 'Dominican Republic', es: 'República Dominicana' } },
  geo: { latitude: 19.749444, longitude: -70.517222 },
  sameAs: [WIKIPEDIA, WIKIDATA],
  /** Places of the town that the activities page describes (by activity id). */
  attractions: [
    { activity: 'playa-sosua', name: { en: 'Playa Sosúa', es: 'Playa Sosúa' } },
    { activity: 'playa-alicia', name: { en: 'Playa Alicia', es: 'Playa Alicia' } },
    { activity: 'jewish-museum', name: { en: 'Jewish Museum of Sosúa', es: 'Museo Judío de Sosúa' } },
  ],
  description: {
    en: 'A town in Puerto Plata province, on the north coast of the Dominican Republic, set on a sheltered bay with reefs for snorkeling and diving.',
    es: 'Un pueblo de la provincia de Puerto Plata, en la costa norte de la República Dominicana, junto a una bahía protegida con arrecifes para hacer snorkel y buceo.',
  },
  sources: [
    { url: WIKIPEDIA, checked: '2026-12-22' },
    { url: WIKIDATA, checked: '2026-12-22' },
    { url: 'https://www.godominicanrepublic.com/destinations/sosua', checked: '2026-12-22' },
  ],
};
