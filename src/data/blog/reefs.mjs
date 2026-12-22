/** reefs.mjs — Snorkeling from the beach and diving by boat in Sosúa. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'reefs',
  slug: { en: 'snorkeling-and-diving-in-sosua', es: 'snorkel-y-buceo-en-sosua' },
  published: '2026-12-22',
  photo: 'assets/img/blog/snorkeling-diving.webp',
  topic: { en: 'The sea', es: 'El mar' },
  title: { en: 'Snorkeling and diving in Sosúa: where to go', es: 'Snorkel y buceo en Sosúa: dónde ir' },
  description: {
    en: 'Where to snorkel in Sosúa without a boat, which dive sites suit each level, how warm the water is and what to watch out for: urchins, boats and rain.',
    es: 'Dónde hacer snorkel en Sosúa sin barco, qué puntos de buceo van con cada nivel, la temperatura del agua y qué vigilar: erizos, barcos y lluvia.',
  },
  h1: { en: 'Snorkeling and diving in Sosúa', es: 'Snorkel y buceo en Sosúa' },
  answer: {
    en: 'You can snorkel in Sosúa without a boat: the reef is about 100 meters from the sand of Playa Sosúa, and there are rocks with small fish at the edge of Playa Alicia. For divers there are close to 20 sites within reach by boat, from shallow reefs for beginners to a wreck at 35 meters. The water is around 26 to 28 °C (79 to 82 °F).',
    es: 'En Sosúa se puede hacer snorkel sin barco: el arrecife está a unos 100 metros de la arena de Playa Sosúa, y al borde de Playa Alicia hay rocas con peces pequeños. Para los buzos hay cerca de 20 puntos a los que se llega en barco, desde arrecifes poco profundos para principiantes hasta un barco hundido a 35 metros. El agua está entre 26 y 28 °C.',
  },
  sections: [
    {
      id: 'from-the-beach',
      heading: { en: 'Snorkeling from the beach', es: 'Snorkel desde la playa' },
      body: [
        { p: {
          en: '**Playa Sosúa.** Walk to the east end, the El Batey side, and go in by the rocks. The best coral is farther out, near the reef, so this is for people who swim well. You can rent a mask and fins on the beach; your own mask will fit better.',
          es: '**Playa Sosúa.** Camina hasta el extremo este, el lado de El Batey, y entra por las rocas. El mejor coral está más afuera, cerca del arrecife, así que es para quien nada bien. En la playa alquilan máscara y aletas; tu propia máscara te quedará mejor.',
        } },
        { p: {
          en: '**Playa Alicia.** Follow the rocks at the edge of the beach. It is quieter, but there are few services: bring water and something for shade.',
          es: '**Playa Alicia.** Sigue las rocas del borde de la playa. Es más tranquila, pero tiene pocos servicios: lleva agua y algo para la sombra.',
        } },
      ],
    },
    {
      id: 'dive-sites',
      heading: { en: 'Dive sites, by level', es: 'Puntos de buceo, por nivel' },
      body: [
        { p: {
          en: 'The dive centers are in El Batey and their boats leave from the bay. These are some of the best-known sites:',
          es: 'Los centros de buceo están en El Batey y sus barcos salen de la bahía. Estos son algunos de los puntos más conocidos:',
        } },
        { table: {
          caption: { en: 'Some dive sites in Sosúa', es: 'Algunos puntos de buceo de Sosúa' },
          head: [{ en: 'Site', es: 'Punto' }, { en: 'What it is', es: 'Qué es' }, { en: 'For whom', es: 'Para quién' }],
          rows: [
            ['Three Rocks', { en: 'Shallow reef with a coral nursery', es: 'Arrecife poco profundo con un vivero de coral' }, { en: 'Beginners', es: 'Principiantes' }],
            ['Coral Gardens', { en: 'Coral with a small wall at about 15 m (50 ft)', es: 'Coral con una pequeña pared a unos 15 m' }, { en: 'Certified divers', es: 'Buzos certificados' }],
            ['Airport Wall', { en: 'A wall from about 10 m down to almost 30 m (33 to 98 ft), 10 minutes by boat', es: 'Una pared de unos 10 m hasta casi 30 m, a 10 minutos en barco' }, { en: 'Every certification level', es: 'Todos los niveles de certificación' }],
            ['Zingara', { en: 'A sunken ship at about 35 m (115 ft)', es: 'Un barco hundido a unos 35 m' }, { en: 'Advanced divers', es: 'Buzos avanzados' }],
          ],
        } },
        { p: {
          en: 'Never dived? The dive centers offer courses and try dives with an instructor. If you are certified, bring your card.',
          es: '¿Nunca has buceado? Los centros de buceo dan cursos y bautizos con instructor. Si tienes certificación, trae el carnet.',
        } },
      ],
    },
    {
      id: 'when',
      heading: { en: 'The best months and the best hour', es: 'Los mejores meses y la mejor hora' },
      body: [
        { p: {
          en: 'Visibility is best from March to September, and it rains least from June to September. Go in the morning, before the beach fills up, and wait a day or two after heavy rain, because the water turns cloudy.',
          es: 'La mejor visibilidad es de marzo a septiembre, y de junio a septiembre es cuando menos llueve. Ve por la mañana, antes de que se llene la playa, y si ha llovido fuerte espera uno o dos días, porque el agua se pone turbia.',
        } },
        { p: {
          en: 'In winter, humpback whales pass along this coast. To see them up close, go to [Samaná Bay](page:activities#whale-watching), where the boats run from January to March.',
          es: 'En invierno pasan ballenas jorobadas por esta costa. Para verlas de cerca hay que ir a la [bahía de Samaná](page:activities#whale-watching), donde los barcos salen de enero a marzo.',
        } },
      ],
    },
    {
      id: 'safety',
      heading: { en: 'Before you get in the water', es: 'Antes de meterte al agua' },
      body: [
        { list: [
          { en: '**Wear water shoes.** There are sea urchins in the shallows.', es: '**Ponte zapatos de agua.** Hay erizos en lo bajito.' },
          { en: '**Watch for boats.** Tour and dive boats cross the bay. Stay near other swimmers and out of their way.', es: '**Cuidado con los barcos.** Los de excursiones y buceo cruzan la bahía. Quédate cerca de otros bañistas y fuera de su paso.' },
          { en: '**Don’t touch the coral or stand on it.** It breaks easily and takes years to grow back.', es: '**No toques el coral ni te pares encima.** Se rompe con facilidad y tarda años en crecer.' },
          { en: '**Leave 18 hours between your last dive and your flight.** Plan your dives for the first days of the trip.', es: '**Deja 18 horas entre el último buceo y el vuelo.** Bucea en los primeros días del viaje.' },
          { en: '**Don’t leave your things alone on the sand.** Take turns, or carry only what you can lose.', es: '**No dejes tus cosas solas en la arena.** Túrnense, o lleva solo lo que puedas perder.' },
        ] },
      ],
    },
  ],
  faqs: [
    {
      id: 'learn-to-dive',
      question: { en: 'Can beginners dive in Sosúa?', es: '¿Se puede bucear en Sosúa sin experiencia?' },
      answer: {
        en: 'Yes. The dive centers in El Batey offer try dives and certification courses, and there are shallow sites such as Three Rocks for first dives.',
        es: 'Sí. Los centros de buceo de El Batey ofrecen bautizos y cursos de certificación, y hay puntos poco profundos, como Three Rocks, para empezar.',
      },
    },
    {
      id: 'water-temperature',
      question: { en: 'How warm is the water in Sosúa?', es: '¿Qué temperatura tiene el agua en Sosúa?' },
      answer: {
        en: 'Between about 26 and 28 °C (79 to 82 °F), warm enough to snorkel all year.',
        es: 'Entre unos 26 y 28 °C, así que se puede hacer snorkel todo el año.',
      },
    },
    {
      id: 'fly-after-diving',
      question: { en: 'How long after diving can I fly?', es: '¿Cuánto hay que esperar para volar después de bucear?' },
      answer: {
        en: 'Leave at least 18 hours between your last dive and your flight, and ask your dive center: it can be longer after several days of diving.',
        es: 'Deja al menos 18 horas entre el último buceo y el vuelo, y pregunta en tu centro de buceo: puede hacer falta más tiempo si buceaste varios días.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'excursions', key: 'link.excursions' }],
  sources: [SRC.exploras, SRC.godrWall, SRC.godrBeach, SRC.ssi, SRC.wikivoyageSosua, SRC.drr],
};
