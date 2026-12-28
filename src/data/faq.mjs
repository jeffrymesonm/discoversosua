/**
 * faq.mjs — The questions visitors ask search engines and AI assistants about Sosúa, each
 * answered in a few sentences at the end of the page it belongs to (and in its FAQPage JSON-LD).
 *
 * No answer says anything new: each one is built from entries of the other data files, taking
 * their names, days and prices from them so they cannot drift, and carries their sources. A
 * question lives on one page only, so no two pages mark up the same question. The questions of the
 * blog posts are written with each post and join the list here, with the post's sources.
 */
import { formatDop, formatTime, formatUsd, listPhrase, longDate, longMonth, lowerFirst } from '../format.mjs';
import { busSummary } from '../bus-summary.mjs';
import { fareDates } from '../route-planner.mjs';
import { ui } from '../i18n/ui.mjs';
import { SOSUA } from './place.mjs';
import { RANKING, RESTAURANTS } from './restaurants.mjs';
import { VENUES, DAY_NAMES, musicDays, venueDays } from './music.mjs';
import { ACTIVITIES } from './activities.mjs';
import { EXCURSIONS } from './excursions.mjs';
import { TRANSPORT, TRANSPORT_NOTE } from './transport.mjs';
import { LINES } from './routes.mjs';
import { BUSES } from './buses.mjs';
import { SERVICES } from './services.mjs';
import { TIPS } from './tips.mjs';
import { POSTS, postPageId } from './blog/index.mjs';

const LANGS = ['en', 'es'];

/**
 * An entry of a data list, by id.
 * @param {object[]} list - Entries.
 * @param {string} id - Id.
 * @returns {object} The entry.
 * @throws {Error} When there is none, so a renamed entry breaks the build, not the answer.
 */
function find(list, id) {
  const entry = list.find((e) => e.id === id);
  if (!entry) throw new Error(`faq: no entry ${id}`);
  return entry;
}

/**
 * Both languages of a text written by a function of the language.
 * @param {(lang: string) => string} write - Writer.
 * @returns {{en: string, es: string}} Bilingual text.
 */
function both(write) {
  return Object.fromEntries(LANGS.map((lang) => [lang, write(lang)]));
}

/**
 * The sources of the entries an answer is built from, each once.
 * @param {...object} entries - Entries with sources (or with url and checked, like RANKING).
 * @returns {object[]} Sources.
 */
function sourcesOf(...entries) {
  const all = entries.flatMap((e) => e.sources || [{ url: e.url, checked: e.checked }]);
  const key = (s) => s.url || `${s.by}:${s.note || ''}`;
  return all.filter((s, i) => all.findIndex((o) => key(o) === key(s)) === i);
}

/** Cuisines English writes with a capital (nationalities and regions). */
const PROPER = /^(American|Asian|Caribbean|European|Dominican|French|Indian|Italian|Japanese|Latin|Mediterranean|Mexican|Spanish|Thai)\b/;

/**
 * A cuisine inside a sentence: "seafood", "Mexican" / "pescados y mariscos", "mexicana".
 * @param {{en: string, es: string}} cuisine - Cuisine label.
 * @param {string} lang - Language code.
 * @returns {string} The cuisine.
 */
function cuisineInSentence(cuisine, lang) {
  return lang === 'en' && PROPER.test(cuisine.en) ? cuisine.en : lowerFirst(cuisine[lang]);
}

/** The price of each group size, e.g. "US$30 for 1–2 people"; `key` is "usd" or "optionUsd". */
const byGroup = (e, key, lang) => e.prices.map((p) => `${formatUsd(p[key])} ${lang === 'en' ? 'for' : 'para'} ${p.group[lang]}`);

/**
 * The prices of an excursion as one sentence, and another with its option if it has one.
 * @param {object} e - Excursion.
 * @param {string} lang - Language code.
 * @returns {string} E.g. "Price per person, by group size: US$30 for 1–2 people, … and US$12 for 15–50 people."
 */
function priceSentence(e, lang) {
  const items = e.boats
    ? e.boats.map((b) => (lang === 'en'
      ? `${b.name[lang]}, ${formatUsd(b.usd)} with ${b.included} people included and ${formatUsd(b.extraUsd)} for each extra person`
      : `${b.name[lang]}, ${formatUsd(b.usd)} con ${b.included} personas incluidas y ${formatUsd(b.extraUsd)} por cada persona extra`))
    : byGroup(e, 'usd', lang);
  const option = e.option ? ` ${e.option.with[lang]}: ${listPhrase(byGroup(e, 'optionUsd', lang), lang)}.` : '';
  return `${e.priceUnit[lang]}: ${e.boats ? items.join('; ') : listPhrase(items, lang)}.${option}`;
}

const restaurant = (id) => find(RESTAURANTS, id);
const activity = (id) => find(ACTIVITIES, id);
const transport = (id) => find(TRANSPORT, id);
const service = (id) => find(SERVICES, id);
const tip = (id) => find(TIPS, id);
/** Places with live music but no fixed night. */
const someNights = both((lang) => listPhrase(VENUES.filter((v) => !venueDays(v.id).length).map((v) => v.name), lang));
const snorkel = activity('snorkel-diving');
const mainBeach = activity('playa-sosua');
const alicia = activity('playa-alicia');
const museum = activity('jewish-museum');

/** Pages only the answers about what to do cite. */
const checked = '2026-12-27';
const CABLE_CAR = [
  { url: 'https://www.diariolibre.com/politica/gobierno/2026/10/03/inician-trabajos-para-modernizar-teleferico-de-puerto-plata/3677880', checked },
  { url: 'https://www.exploras.do/blog/teleferico-puerto-plata-cable-car-closed-isabel-de-torres', checked },
];
const publicRides = TRANSPORT.filter((m) => m.group === 'public');
const line = (id) => find(LINES, id);
const bus = (id) => find(BUSES.destinations, id);

/**
 * The row of a drivers' sheet for a ride, in either direction.
 * @param {string} lineId - Line.
 * @param {string} a - Stop id.
 * @param {string} b - Stop id.
 * @returns {{day: number, night?: number}} The row.
 * @throws {Error} When the sheet does not have the ride.
 */
function fareOf(lineId, a, b) {
  const row = line(lineId).fares.find((f) => (f.from === a && f.to?.includes(b)) || (f.from === b && f.to?.includes(a)));
  if (!row) throw new Error(`faq: no fare ${lineId} ${a} ${b}`);
  return row;
}

/** What a guagua costs, with the date of its sheet: it is years old. */
function guaguaFare(a, b, lang) {
  const { day } = fareOf('guagua', a, b);
  const month = longMonth(line('guagua').days.since, lang);
  return lang === 'en'
    ? `The latest guagua fare list we have, from ${month}, says ${formatDop(day)} per person; it may cost more today.`
    : `La última lista de precios de las guaguas que tenemos, de ${month}, dice ${formatDop(day)} por persona; hoy puede costar más.`;
}

/** Where the times of the buses come from, and when they were looked up. */
const busesChecked = (lang) => (lang === 'en'
  ? `Times from the Caribe Tours website, looked up on ${longDate(BUSES.checked, lang)}.`
  : `Horarios de la web de Caribe Tours, consultados el ${longDate(BUSES.checked, lang)}.`);

/** Questions about one excursion's price: the question is written, the answer comes from the data. */
const EXCURSION_QUESTIONS = {
  'city-tour': { en: 'What does the Puerto Plata City Tour cost from Sosúa?', es: '¿Qué precio tiene el City Tour por Puerto Plata desde Sosúa?' },
  'punta-rusia': { en: 'What does the trip to Punta Rusia and Cayo Arena cost from Sosúa?', es: '¿Qué precio tiene la excursión a Punta Rusia y Cayo Arena desde Sosúa?' },
  damajagua: { en: 'What does the trip to the Damajagua waterfalls cost from Sosúa?', es: '¿Qué precio tiene la excursión a los charcos de Damajagua desde Sosúa?' },
  horseback: { en: 'What does horseback riding cost in Sosúa?', es: '¿Qué precio tiene la cabalgata en Sosúa?' },
  catamaran: { en: 'What does it cost to rent a private catamaran in Sosúa?', es: '¿Cuánto cuesta alquilar un catamarán privado en Sosúa?' },
};

/** @type {Array<{id: string, page: string, question: {en: string, es: string}, answer: {en: string, es: string}, sources: object[]}>} */
export const FAQS = [
  {
    id: 'where-is-sosua',
    page: 'home',
    question: { en: 'Where is Sosúa?', es: '¿Dónde está Sosúa?' },
    answer: {
      en: `On the north coast of the Dominican Republic, in ${SOSUA.province} province, 15 to 20 minutes from the Puerto Plata airport and about 15 minutes from Cabarete.`,
      es: `En la costa norte de la República Dominicana, en la provincia de ${SOSUA.province}, a entre 15 y 20 minutos del aeropuerto de Puerto Plata y a unos 15 minutos de Cabarete.`,
    },
    sources: sourcesOf(SOSUA, tip('airport'), transport('taxi')),
  },
  {
    id: 'sosua-known-for',
    page: 'home',
    question: { en: 'What is Sosúa known for?', es: '¿Por qué se conoce Sosúa?' },
    answer: {
      en: 'For its bay: calm, clear water where you can swim, snorkel and dive on reefs near the shore. The town also has an unusual history, since Jewish refugees from Europe settled here in the 1940s.',
      es: 'Por su bahía: agua tranquila y clara para nadar, hacer snorkel y bucear en arrecifes cerca de la orilla. El pueblo tiene además una historia poco común, porque en los años 40 se establecieron aquí refugiados judíos de Europa.',
    },
    sources: sourcesOf(SOSUA, snorkel, museum),
  },
  {
    id: 'sosua-or-cabarete',
    page: 'home',
    question: { en: 'Should I stay in Sosúa or Cabarete?', es: '¿Es mejor quedarse en Sosúa o en Cabarete?' },
    answer: {
      en: 'They are about 15 minutes apart, so you can visit both. Sosúa suits you if you want a calm bay for swimming, snorkeling and diving. Cabarete is built around kitesurfing and has the livelier beach bars.',
      es: 'Están a unos 15 minutos, así que puedes visitar los dos. Sosúa te conviene si buscas una bahía tranquila para nadar, hacer snorkel y bucear. Cabarete gira en torno al kitesurf y sus bares de playa son más animados.',
    },
    sources: sourcesOf(transport('taxi'), SOSUA),
  },

  {
    id: 'best-restaurants',
    page: 'eat',
    question: { en: 'Which are the best restaurants in Sosúa?', es: '¿Qué restaurantes son los mejores de Sosúa?' },
    answer: both((lang) => {
      const list = listPhrase(RESTAURANTS.map((r) => `${r.name} (${cuisineInSentence(r.cuisine, lang)})`), lang);
      return lang === 'en'
        ? `These five come up again and again in food guides: ${list}. ${RANKING.label.en}.`
        : `Estos cinco aparecen una y otra vez en las guías gastronómicas: ${list}. ${RANKING.label.es}.`;
    }),
    sources: sourcesOf(RANKING, ...RESTAURANTS),
  },
  {
    id: 'sunset-dinner',
    page: 'eat',
    question: { en: 'Where can I have dinner at sunset in Sosúa?', es: '¿Dónde cenar viendo el atardecer en Sosúa?' },
    answer: both((lang) => (lang === 'en'
      ? `At ${restaurant('waterfront-playa-alicia').name}. ${restaurant('waterfront-playa-alicia').why.en}`
      : `En ${restaurant('waterfront-playa-alicia').name}. ${restaurant('waterfront-playa-alicia').why.es}`)),
    sources: sourcesOf(restaurant('waterfront-playa-alicia')),
  },
  {
    id: 'breakfast',
    page: 'eat',
    question: { en: 'Where is a good breakfast in Sosúa?', es: '¿Dónde hay un buen desayuno en Sosúa?' },
    answer: both((lang) => (lang === 'en'
      ? `At ${restaurant('dolci-e-sapori').name}, a bakery on Pedro Clisante street with Italian pastries, coffee and a full breakfast menu. ${restaurant('waterfront-playa-alicia').name} serves a Dominican breakfast with a view of the bay.`
      : `En ${restaurant('dolci-e-sapori').name}, una pastelería de la calle Pedro Clisante con dulces italianos, café y carta de desayunos. ${restaurant('waterfront-playa-alicia').name} sirve desayuno dominicano con vista a la bahía.`)),
    sources: sourcesOf(restaurant('dolci-e-sapori'), restaurant('waterfront-playa-alicia')),
  },
  {
    id: 'eat-with-children',
    page: 'eat',
    question: { en: 'Where can I eat with children in Sosúa?', es: '¿Dónde comer con niños en Sosúa?' },
    answer: both((lang) => (lang === 'en'
      ? `At ${restaurant('nlb').name}, just east of the center: it has pizza, a long menu and a play area for children.`
      : `En ${restaurant('nlb').name}, un poco al este del centro: tiene pizza, una carta larga y un área de juegos para niños.`)),
    sources: sourcesOf(restaurant('nlb')),
  },

  {
    id: 'where-live-music',
    page: 'live-music',
    question: { en: 'Where is there live music in Sosúa?', es: '¿Dónde hay música en vivo en Sosúa?' },
    answer: both((lang) => musicDays().map(({ day, venues }) => {
      const places = listPhrase(venues.map((v) => v.name), lang);
      return lang === 'en' ? `On ${DAY_NAMES.en[day]}: ${places}.` : `El ${DAY_NAMES.es[day].toLowerCase()}: ${places}.`;
    }).concat(lang === 'en'
      ? [`Some nights, on no fixed day: ${someNights.en}.`, 'Bands change, so check with the place before you go.']
      : [`Algunas noches, sin día fijo: ${someNights.es}.`, 'Las bandas cambian, así que confirma con el lugar antes de ir.']).join(' ')),
    sources: sourcesOf(...VENUES),
  },
  {
    id: 'back-at-night',
    page: 'live-music',
    question: { en: 'How do I get back to my hotel at night in Sosúa?', es: '¿Cómo vuelvo al hotel de noche en Sosúa?' },
    answer: both((lang) => `${tip('night').body[lang]} ${lang === 'en' ? 'Agree on the fare before you set off.' : 'Acuerda el precio antes de salir.'}`),
    sources: sourcesOf(tip('night'), transport('taxi')),
  },

  {
    id: 'best-things-to-do',
    page: 'activities',
    question: { en: 'What are the top things to do in Sosúa?', es: '¿Cuáles son los mejores planes en Sosúa?' },
    answer: {
      en: 'Swimming at Playa Sosúa, snorkeling or diving on the reef, the sunset from Playa Alicia, live music on Wednesdays, Fridays and Saturdays, and a catamaran trip that leaves from the beach. If you have a day to go out, choose between Puerto Plata, the waterfalls of Damajagua, Cayo Arena and Cabarete.',
      es: 'Bañarte en Playa Sosúa, hacer snorkel o bucear en el arrecife, ver el atardecer desde Playa Alicia, oír música en vivo los miércoles, viernes y sábados, y salir en catamarán desde la playa. Si tienes un día para salir del pueblo, elige entre Puerto Plata, los charcos de Damajagua, Cayo Arena y Cabarete.',
    },
    sources: sourcesOf(mainBeach, alicia, snorkel, activity('live-music'), activity('catamaran'), activity('puerto-plata'), activity('damajagua'), activity('cayo-arena'), activity('cabarete')),
  },
  {
    id: 'with-children',
    page: 'activities',
    question: { en: 'Is Sosúa good for a trip with children?', es: '¿Es Sosúa buen sitio para ir con niños?' },
    answer: {
      en: 'Yes. The bay is sheltered, and the water is shallow near the sand. When they tire of the beach there is Laguna SOV, a water park 3 km away that opens every day from 10 AM to 6 PM, and the boats of Laguna Gri-Gri, a little over an hour by car. The waterfalls of Damajagua are for children of 12 or older.',
      es: 'Sí. La bahía es protegida y el agua es baja cerca de la arena. Cuando se cansen de la playa está Laguna SOV, un parque acuático a 3 km que abre todos los días de 10 AM a 6 PM, y los botes de la Laguna Gri-Gri, a poco más de una hora en carro. A los charcos de Damajagua se puede ir a partir de los 12 años.',
    },
    sources: sourcesOf(mainBeach, activity('laguna-sov'), activity('rio-san-juan'), activity('damajagua')),
  },
  {
    id: 'when-it-rains',
    page: 'activities',
    question: { en: 'What is there to do in Sosúa on a rainy day?', es: '¿Qué se puede hacer en Sosúa un día de lluvia?' },
    answer: {
      en: 'Go to Puerto Plata, 25 km away, for the Amber Museum and the rum museum, have coffee and pastries in El Batey, or take a dance class in Cabarete. In the evening there may be live music. Don’t go to Damajagua that day, nor out to snorkel, because the rivers rise and the bay turns cloudy.',
      es: 'Ve a Puerto Plata, a 25 km, a ver el Museo del Ámbar y el del ron, toma café con algo dulce en El Batey o apúntate a una clase de baile en Cabarete. Por la noche quizá haya música en vivo. Ese día no vayas a Damajagua ni a hacer snorkel, porque los ríos crecen y la bahía se enturbia.',
    },
    sources: [...sourcesOf(activity('puerto-plata'), activity('dance-classes'), activity('live-music'), activity('damajagua')), { url: 'https://www.exploras.do/blog/sosua-beach-guide', checked }],
  },
  {
    id: 'free-things',
    page: 'activities',
    question: { en: 'Which things to do in Sosúa are free?', es: '¿Qué planes de Sosúa son gratis?' },
    answer: {
      en: 'Both beaches, the sunset at Playa Alicia, snorkeling from the sand if you bring your mask, and a walk by day through El Batey and Los Charamicos, the two neighborhoods at the ends of the bay. In Cabarete, 20 minutes away, it costs nothing to watch the kites in the afternoon.',
      es: 'Las dos playas, el atardecer en Playa Alicia, el snorkel desde la arena si traes tu máscara, y un paseo de día por El Batey y Los Charamicos, los dos barrios de los extremos de la bahía. En Cabarete, a 20 minutos, ver las cometas por la tarde no cuesta nada.',
    },
    sources: sourcesOf(mainBeach, alicia, snorkel, activity('cabarete')),
  },
  {
    id: 'without-diving',
    page: 'activities',
    question: { en: 'What is there in Sosúa if you don’t dive?', es: '¿Qué hay en Sosúa si no buceas?' },
    answer: {
      en: 'Plenty. You can see part of the reef with a mask from the beach, or rent a catamaran with your friends. On land there are live music, two neighborhoods to walk around and a water park, and the waterfalls of Damajagua and the old town of Puerto Plata are close enough for a day out.',
      es: 'Bastante. Parte del arrecife se ve con una máscara desde la playa, o puedes alquilar un catamarán con tus amigos. En tierra hay música en vivo, dos barrios para caminar y un parque acuático, y para pasar el día tienes cerca los charcos de Damajagua y el centro antiguo de Puerto Plata.',
    },
    sources: sourcesOf(snorkel, activity('catamaran'), activity('live-music'), activity('laguna-sov'), activity('damajagua'), activity('puerto-plata')),
  },
  {
    id: 'cable-car',
    page: 'activities',
    question: { en: 'Can you ride the cable car in Puerto Plata now?', es: '¿Se puede subir ahora al teleférico de Puerto Plata?' },
    answer: {
      en: 'No. The cable car stopped in June 2024, although many guides still list it. In October 2026 the works for new cabins began, and the government’s target is the first quarter of 2028. To go up the mountain today you need a guide, on foot, or a 4x4.',
      es: 'No. El teleférico paró en junio de 2024, aunque muchas guías todavía lo recomiendan. En octubre de 2026 empezaron las obras para poner cabinas nuevas, y la meta del Gobierno es el primer trimestre de 2028. Hoy a la montaña se sube con guía, a pie, o en un 4x4.',
    },
    sources: CABLE_CAR,
  },
  {
    id: 'where-to-snorkel',
    page: 'activities',
    question: { en: 'Can you snorkel from the beach in Sosúa?', es: '¿Se puede hacer snorkel desde la playa en Sosúa?' },
    answer: {
      en: 'Yes. The bay is sheltered and the reefs start near the shore, both at Playa Sosúa and at Playa Alicia. At Playa Sosúa, head for the rocks at the eastern end.',
      es: 'Sí. La bahía está protegida y los arrecifes empiezan cerca de la orilla, tanto en Playa Sosúa como en Playa Alicia. En Playa Sosúa, ve hacia las rocas del extremo este.',
    },
    sources: sourcesOf(snorkel, mainBeach),
  },
  {
    id: 'best-time-to-dive',
    page: 'activities',
    question: { en: 'When is the best time to dive in Sosúa?', es: '¿Cuándo es mejor bucear en Sosúa?' },
    answer: {
      en: 'From March to September, when visibility is best. The Airport Wall, 10 minutes by boat from the bay, is open to every certification level.',
      es: 'De marzo a septiembre, cuando hay mejor visibilidad. El Airport Wall, a 10 minutos en barco de la bahía, es para todos los niveles de certificación.',
    },
    sources: sourcesOf(tip('visibility'), snorkel),
  },
  {
    id: 'quietest-beach',
    page: 'activities',
    question: { en: 'Which beach in Sosúa is quieter?', es: '¿Qué playa de Sosúa es más tranquila?' },
    answer: {
      en: 'Playa Alicia, about five minutes on foot from Playa Sosúa and at the bottom of a long staircase. Playa Sosúa has the bars, restaurants and shops, and it gets busy on weekends and holidays.',
      es: 'Playa Alicia, a unos cinco minutos a pie de Playa Sosúa y al final de una escalera larga. En Playa Sosúa están los bares, restaurantes y tiendas, y se llena los fines de semana y feriados.',
    },
    sources: sourcesOf(alicia, mainBeach),
  },
  {
    id: 'jewish-history',
    page: 'activities',
    question: { en: 'Why is there a Jewish museum in Sosúa?', es: '¿Por qué hay un museo judío en Sosúa?' },
    answer: {
      en: 'Because in the 1940s Jewish refugees who had fled Nazi Europe settled here and built up the town’s dairy and meat industry. The museum, beside the synagogue in El Batey, tells their story, but it is closed for now.',
      es: 'Porque en los años 40 se establecieron aquí refugiados judíos que huyeron de la Europa nazi y levantaron la industria de lácteos y carne del pueblo. El museo, junto a la sinagoga de El Batey, cuenta su historia, pero por el momento está cerrado.',
    },
    sources: sourcesOf(museum),
  },
  {
    id: 'whale-watching',
    page: 'activities',
    question: { en: 'Which months are for whale watching from Sosúa?', es: '¿En qué meses se ven ballenas desde Sosúa?' },
    answer: {
      en: 'January to March. The boats leave from Samaná Bay, where humpback whales gather each winter, so from Sosúa it is a trip along the coast.',
      es: 'De enero a marzo. Los barcos salen de la bahía de Samaná, donde las ballenas jorobadas se reúnen cada invierno, así que desde Sosúa es un viaje por la costa.',
    },
    sources: sourcesOf(activity('whale-watching')),
  },

  ...EXCURSIONS.map((e) => ({
    id: `price-${e.id}`,
    page: 'excursions',
    question: EXCURSION_QUESTIONS[e.id] || (() => { throw new Error(`faq: no question for excursion ${e.id}`); })(),
    answer: both((lang) => `${priceSentence(e, lang)} ${e.facts.map((f) => f[lang]).join('. ')}.`),
    sources: sourcesOf(e),
  })),

  {
    id: 'closest-airport',
    page: 'getting-around',
    question: { en: 'Which airport is closest to Sosúa?', es: '¿Qué aeropuerto queda más cerca de Sosúa?' },
    answer: tip('airport').body,
    sources: sourcesOf(tip('airport')),
  },
  {
    id: 'how-to-get-around',
    page: 'getting-around',
    question: { en: 'Do I need a car in Sosúa?', es: '¿Hace falta un carro en Sosúa?' },
    answer: both((lang) => {
      const rides = listPhrase(publicRides.map((m) => lowerFirst(m.name[lang])), lang);
      return lang === 'en'
        ? `Not in the center, which you can cover on foot. For longer trips there are ${rides}, as well as taxis.`
        : `En el centro no, porque se recorre a pie. Para trayectos más largos hay ${rides}, además de taxis.`;
    }),
    sources: sourcesOf(TRANSPORT_NOTE, ...publicRides, transport('taxi')),
  },
  {
    id: 'sosua-to-cabarete',
    page: 'getting-around',
    question: { en: 'How do I get from Sosúa to Cabarete?', es: '¿Cómo ir de Sosúa a Cabarete?' },
    answer: both((lang) => `${lang === 'en'
      ? 'By taxi in about 15 minutes, agreeing on the fare first, or in a guagua, the shared vans you wave down on the main road and pay in small bills.'
      : 'En taxi en unos 15 minutos, con el precio acordado antes, o en guagua, las vans compartidas que se paran en la carretera principal y se pagan con billetes pequeños.'} ${guaguaFare('sosua', 'cabarete', lang)}`),
    sources: sourcesOf(transport('taxi'), transport('guagua'), line('guagua')),
  },
  {
    id: 'sosua-to-puerto-plata',
    page: 'getting-around',
    question: { en: 'How do I get from Sosúa to Puerto Plata, and what does it cost?', es: '¿Cómo ir de Sosúa a Puerto Plata y cuánto cuesta?' },
    answer: both((lang) => {
      const { day, night } = fareOf('carro', 'sosua', 'puerto-plata');
      const from = formatTime(line('carro').nightFrom);
      const board = lowerFirst(line('carro').board.sosua.text[lang]);
      const { fare } = busSummary(bus('bus-puerto-plata'), lang);
      return lang === 'en'
        ? `In a shared car (carro público), for ${formatDop(day)} per person by day and ${formatDop(night)} at night (from ${from}). In Sosúa you catch it ${board} ${fareDates(line('carro'), lang)} Guaguas go there too, and with Caribe Tours it is ${fare}.`
        : `En carro público, por ${formatDop(day)} por persona de día y ${formatDop(night)} de noche (desde las ${from}). En Sosúa se toma ${board} ${fareDates(line('carro'), lang)} También pasan guaguas, y con Caribe Tours cuesta ${fare}.`;
    }),
    sources: sourcesOf(line('carro'), line('guagua'), BUSES),
  },
  {
    id: 'car-to-airport',
    page: 'getting-around',
    question: { en: 'Do the shared cars from Sosúa go to Puerto Plata airport?', es: '¿Los carros públicos de Sosúa llegan al aeropuerto de Puerto Plata?' },
    answer: both((lang) => {
      const { day, night } = fareOf('carro', 'sosua', 'airport');
      if (day !== night) throw new Error('faq: the fare to the airport now changes at night');
      return lang === 'en'
        ? `Only to the entrance: they drop you at the toll booth and do not go up to the terminal. From Sosúa it is ${formatDop(day)} per person, day or night. ${fareDates(line('carro'), lang)}`
        : `Solo hasta la entrada: te dejan en el peaje y no llegan hasta la terminal. Desde Sosúa cuesta ${formatDop(day)} por persona, de día y de noche. ${fareDates(line('carro'), lang)}`;
    }),
    sources: sourcesOf(line('carro')),
  },
  {
    id: 'bus-santo-domingo',
    page: 'getting-around',
    question: { en: 'Is there a bus from Sosúa to Santo Domingo?', es: '¿Hay autobús de Sosúa a Santo Domingo?' },
    answer: both((lang) => `${lang === 'en' ? 'Yes, with Caribe Tours.' : 'Sí, con Caribe Tours.'} ${transport('caribe-tours').body[lang]}`),
    sources: sourcesOf(transport('caribe-tours')),
  },
  {
    id: 'caribe-tours-santo-domingo',
    page: 'getting-around',
    question: { en: 'What time do Caribe Tours buses leave Sosúa for Santo Domingo?', es: '¿A qué hora salen los autobuses de Caribe Tours de Sosúa a Santo Domingo?' },
    answer: both((lang) => {
      const { fare, count, first, last } = busSummary(bus('santo-domingo-27-de-febrero'), lang);
      return lang === 'en'
        ? `Every 30 minutes from ${first} to ${last}, ${count} departures a day to the 27 de Febrero terminal, for ${fare}. The ones that leave at 50 minutes past the hour take the bypass and arrive about an hour sooner. ${busesChecked(lang)}`
        : `Cada 30 minutos, de ${first} a ${last}: ${count} salidas al día hasta la terminal de la 27 de Febrero, por ${fare}. Los que salen a las y 50 van por la Circunvalación y llegan alrededor de una hora antes. ${busesChecked(lang)}`;
    }),
    sources: sourcesOf(BUSES),
  },
  {
    id: 'caribe-tours-santiago',
    page: 'getting-around',
    question: { en: 'How much is the bus from Sosúa to Santiago?', es: '¿Cuánto cuesta el autobús de Sosúa a Santiago?' },
    answer: both((lang) => {
      const stations = ['santiago-canabacoa', 'santiago-las-colinas', 'santiago-los-jardines'].map((id) => ({ name: bus(id).name[lang].match(/\((.+)\)/)[1], ...busSummary(bus(id), lang) }));
      if (new Set(stations.map((s) => s.fare)).size > 1) throw new Error('faq: the fare to Santiago now depends on the station');
      const list = listPhrase(stations.map((s) => `${s.name} (${s.buses})`), lang);
      return lang === 'en'
        ? `${stations[0].fare} with Caribe Tours. It has three stations there: ${list}. ${busesChecked(lang)}`
        : `${stations[0].fare} con Caribe Tours. Allí tiene tres terminales: ${list}. ${busesChecked(lang)}`;
    }),
    sources: sourcesOf(BUSES),
  },
  {
    id: 'caribe-tours-book',
    page: 'getting-around',
    question: { en: 'Do I need to book the Caribe Tours bus in Sosúa?', es: '¿Hay que reservar el autobús de Caribe Tours en Sosúa?' },
    answer: both((lang) => ui('buses.text', lang)),
    sources: sourcesOf(BUSES),
  },

  {
    id: 'nearest-hospital',
    page: 'services',
    question: { en: 'Is there a hospital in Sosúa?', es: '¿Hay hospital en Sosúa?' },
    answer: both((lang) => (lang === 'en'
      ? `Yes, ${service('centro-medico-cabarete').name.en}. ${service('centro-medico-cabarete').text.en} In Puerto Plata there is a bigger one, ${service('bournigal').name.en}. In an emergency, dial 911.`
      : `Sí, el ${service('centro-medico-cabarete').name.es}. ${service('centro-medico-cabarete').text.es} En Puerto Plata hay uno más grande, el ${service('bournigal').name.es}. En una emergencia, marca el 911.`)),
    sources: sourcesOf(service('centro-medico-cabarete'), service('bournigal'), service('call-911')),
  },
  {
    id: 'pharmacy-late',
    page: 'services',
    question: { en: 'Is there a pharmacy open at night in Sosúa?', es: '¿Hay una farmacia abierta de noche en Sosúa?' },
    answer: both((lang) => (lang === 'en'
      ? `Until 11 PM, yes: ${service('farmacia-carol').name.en}, next to Sirena Market on the main road, which Google Maps lists as open until that time every day. For a medical emergency during the night, go to ${service('centro-medico-cabarete').name.en}.`
      : `Hasta las 11 de la noche, sí: ${service('farmacia-carol').name.es}, al lado de Sirena Market en la carretera principal, que según Google Maps abre hasta esa hora todos los días. Si es una emergencia médica de madrugada, ve al ${service('centro-medico-cabarete').name.es}.`)),
    sources: sourcesOf(service('farmacia-carol'), service('centro-medico-cabarete')),
  },
  {
    id: 'atms',
    page: 'services',
    question: { en: 'Where are the banks and ATMs in Sosúa?', es: '¿Dónde están los bancos y cajeros de Sosúa?' },
    answer: both((lang) => service('banks').text[lang]),
    sources: sourcesOf(service('banks')),
  },
  {
    id: 'groceries',
    page: 'services',
    question: { en: 'Where can I buy groceries in Sosúa?', es: '¿Dónde hago la compra en Sosúa?' },
    answer: both((lang) => (lang === 'en'
      ? `At ${service('playero').name.en}, on the main road where you turn into El Batey, or at ${service('sirena-market').name.en}, farther along toward Cabarete, which Google Maps lists as open 24 hours. For water, bread or a snack there are colmados, the small corner shops of every neighborhood.`
      : `En el ${service('playero').name.es}, en la carretera principal, a la entrada de El Batey, o en ${service('sirena-market').name.es}, más adelante hacia Cabarete, que según Google Maps abre las 24 horas. Para agua, pan o algo de picar están los colmados, las tiendas pequeñas de cada barrio.`)),
    sources: sourcesOf(service('playero'), service('sirena-market'), service('colmados')),
  },

  {
    id: 'e-ticket',
    page: 'tips',
    question: { en: 'Do I have to fill in an e-ticket to visit Sosúa?', es: '¿Tengo que llenar el e-ticket para visitar Sosúa?' },
    answer: both((lang) => `${lang === 'en' ? 'Yes, if you arrive by plane.' : 'Sí, si llegas en avión.'} ${tip('e-ticket').body[lang]}`),
    sources: sourcesOf(tip('e-ticket')),
  },
  {
    id: 'visa',
    page: 'tips',
    question: { en: 'Is a visa needed for Sosúa?', es: '¿Hace falta visa para ir a Sosúa?' },
    answer: both((lang) => `${lang === 'en' ? 'For most visitors, no.' : 'Para la mayoría de los visitantes, no.'} ${tip('passport').body[lang]}`),
    sources: sourcesOf(tip('passport')),
  },
  {
    id: 'is-it-safe',
    page: 'tips',
    question: { en: 'Is it safe to visit Sosúa?', es: '¿Es seguro visitar Sosúa?' },
    // The governments write about the whole country, not Sosúa: the answer says so.
    answer: {
      en: 'With the usual precautions. In Sosúa the main risk is petty theft, above all of things left on the beach. For the whole country, the British and Canadian governments warn of bag-snatching and pickpocketing, and of violent crime too. Leave your passport in the hotel safe, keep to lit streets at night and take a taxi if you are far. In an emergency, dial 911.',
      es: 'Con las precauciones de siempre. En Sosúa el riesgo principal es el hurto, sobre todo de lo que se deja en la playa. Para todo el país, los gobiernos británico y canadiense avisan de tirones de bolso y carteristas, y también de delitos violentos. Deja el pasaporte en la caja fuerte del hotel, ve de noche por calles con luz y toma un taxi si estás lejos. En una emergencia, marca el 911.',
    },
    sources: sourcesOf(tip('belongings'), tip('night'), tip('emergency')),
  },
  {
    id: 'tap-water',
    page: 'tips',
    question: { en: 'Is the tap water in Sosúa safe to drink?', es: '¿Es potable el agua del grifo en Sosúa?' },
    answer: {
      en: 'No. Drink bottled water, which supermarkets and corner stores sell.',
      es: 'No. Toma agua embotellada, que se vende en supermercados y colmados.',
    },
    sources: sourcesOf(tip('water')),
  },
  {
    id: 'dollars-or-pesos',
    page: 'tips',
    question: { en: 'Should I pay in dollars or pesos in Sosúa?', es: '¿Es mejor pagar en dólares o en pesos en Sosúa?' },
    answer: both((lang) => `${lang === 'en' ? 'In pesos.' : 'En pesos.'} ${tip('cash').body[lang]}`),
    sources: sourcesOf(tip('cash')),
  },
  {
    id: 'tipping',
    page: 'tips',
    question: { en: 'Is a tip included in Sosúa’s restaurants?', es: '¿La propina está incluida en los restaurantes de Sosúa?' },
    answer: both((lang) => `${lang === 'en' ? 'Partly.' : 'En parte.'} ${tip('tipping').body[lang]}`),
    sources: sourcesOf(tip('tipping')),
  },
  {
    id: 'plug-adapter',
    page: 'tips',
    question: { en: 'Will my chargers work in Sosúa?', es: '¿Funcionarán mis cargadores en Sosúa?' },
    answer: both((lang) => `${lang === 'en' ? 'Yes, if they are from the United States or Canada.' : 'Sí, si son de Estados Unidos o Canadá.'} ${tip('power').body[lang]}`),
    sources: sourcesOf(tip('power')),
  },
  {
    id: 'english',
    page: 'tips',
    question: { en: 'Do people speak English in Sosúa?', es: '¿Se habla inglés en Sosúa?' },
    answer: both((lang) => `${lang === 'en' ? 'Yes.' : 'Sí.'} ${tip('language').body[lang]}`),
    sources: sourcesOf(tip('language')),
  },
  {
    id: 'best-time',
    page: 'tips',
    question: { en: 'What is the best month to visit Sosúa?', es: '¿Cuál es el mejor mes para visitar Sosúa?' },
    answer: both((lang) => `${tip('season').body[lang]} ${lang === 'en' ? 'For diving, visibility is best from March to September.' : 'Para bucear, la mejor visibilidad es de marzo a septiembre.'}`),
    sources: sourcesOf(tip('season'), tip('visibility')),
  },

  ...POSTS.flatMap((post) => post.faqs.map((f) => ({ ...f, page: postPageId(post.id), sources: post.sources }))),
];

/**
 * The questions of one page, in order.
 * @param {string} pageId - Page id.
 * @returns {typeof FAQS} Its questions (none for a page without any).
 */
export function faqsOf(pageId) {
  return FAQS.filter((f) => f.page === pageId);
}
