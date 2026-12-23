/**
 * activities.mjs — Things to do in and around Sosúa.
 *
 * "bookable" are the same as on Discover Cabarete: the four the user will sell (2026-12-22), which
 * carry "Booking opens soon", and the dance classes, the option the user chose (2026-12-23): they
 * have a "booking", the teacher's own site, which also has the prices. The others are general
 * information, with no prices, schedules or named schools. Photo alt texts live in media.mjs, next
 * to the file they describe.
 */

const USER = { by: 'user', checked: '2026-12-22' };
const GODR_SOSUA = { url: 'https://www.godominicanrepublic.com/destinations/sosua', checked: '2026-12-22' };
const GODR_BEACH = { url: 'https://www.godominicanrepublic.com/things-to-do/playa-sosua', checked: '2026-12-22' };
const GODR_WALL = { url: 'https://www.godominicanrepublic.com/things-to-do/airport-wall', checked: '2026-12-22' };
const GODR_MUSEUM = { url: 'https://www.godominicanrepublic.com/things-to-do/museo-judio', checked: '2026-12-22' };
const DRR = { url: 'https://drrevealed.com/blog/travel-guides/sos-a-travel-guide-2026-everything-you-need-to-know-before-you-go', checked: '2026-12-22' };
const FOODSTU = { url: 'https://findmyfoodstu.com/best-upscale-restaurants-cabarete-sosua/', checked: '2026-12-22' };
const WIKIPEDIA = { url: 'https://en.wikipedia.org/wiki/Sos%C3%BAa', checked: '2026-12-22' };
const PASO = { url: 'https://pasodominican.com/live-music-sosua/', checked: '2026-12-22' };

export const ACTIVITIES = [
  {
    id: 'dance-classes',
    bookable: true,
    booking: { site: 'Salsa Bachata Cabarete', url: { en: 'https://salsabachatacabarete.com/index-en.html', es: 'https://salsabachatacabarete.com/' } },
    name: { en: 'Dance classes', es: 'Clases de baile' },
    body: {
      en: 'Learn Dominican bachata, salsa or merengue in a private class with Fraimy Pérez, a Dominican teacher. You can start from zero and come on your own. The classes are in Cabarete, about 15 minutes away, and you agree on the day and the meeting point by WhatsApp.',
      es: 'Aprende bachata dominicana, salsa o merengue en una clase privada con el instructor dominicano Fraimy Pérez. No necesitas experiencia ni pareja. Las clases son en Cabarete, a unos 15 minutos, y el día y el punto de encuentro se acuerdan por WhatsApp.',
    },
    photo: { src: 'assets/img/activities/dance-classes.webp' },
    sources: [{ by: 'user', checked: '2026-12-23' }, { url: 'https://salsabachatacabarete.com/', checked: '2026-12-23' }],
  },
  {
    id: 'dominican-cooking',
    bookable: true,
    name: { en: 'Dominican cooking', es: 'Cocina dominicana' },
    body: {
      en: 'A hands-on class: you cook the dishes Dominicans eat at home.',
      es: 'Una clase práctica: cocinas los platos que los dominicanos comen en casa.',
    },
    photo: { src: 'assets/img/activities/dominican-cooking.webp' },
    sources: [USER],
  },
  {
    id: 'neighborhood-tour',
    bookable: true,
    name: { en: 'Neighborhood tour', es: 'Tour por el barrio' },
    body: {
      en: 'See the Sosúa where people live, away from the hotels and the beach.',
      es: 'Conoce la Sosúa donde vive la gente, lejos de los hoteles y de la playa.',
    },
    photo: { src: 'assets/img/activities/neighborhood-tour.webp' },
    sources: [USER],
  },
  {
    id: 'laguna-dudu-playa-grande',
    bookable: true,
    name: { en: 'Laguna Dudú and Playa Grande', es: 'Laguna Dudú y Playa Grande' },
    body: {
      en: 'A day along the coast to the east. In Cabrera, Laguna Dudú has turquoise freshwater pools among caves and forest, with kayaks and a zipline that drops you into the deepest one. Playa Grande is a wide Atlantic beach with cliffs behind it.',
      es: 'Un día por la costa hacia el este. En Cabrera, la Laguna Dudú tiene pozas de agua dulce color turquesa entre cuevas y bosque, con kayaks y una tirolina que te suelta en la más profunda. Playa Grande es una playa ancha del Atlántico con acantilados detrás.',
    },
    photo: { src: 'assets/img/activities/laguna-dudu-playa-grande.webp' },
    sources: [
      USER,
      { url: 'https://www.godominicanrepublic.com/things-to-do/laguna-dudu', checked: '2026-12-20' },
      { url: 'https://www.godominicanrepublic.com/destinations/cabrera', checked: '2026-12-20' },
      { by: 'internal', note: 'sgcaribbeantransfertours rio-san-juan.html (Playa Grande)', checked: '2026-12-20' },
    ],
  },
  {
    id: 'whale-watching',
    bookable: true,
    name: { en: 'Whale watching', es: 'Avistamiento de ballenas' },
    body: {
      en: 'Humpback whales gather in Samaná Bay each winter. The boats that go out to see them run from January to March.',
      es: 'Las ballenas jorobadas se reúnen cada invierno en la bahía de Samaná. Los barcos que salen a verlas lo hacen de enero a marzo.',
    },
    photo: { src: 'assets/img/activities/whale-watching.webp' },
    sources: [USER, { url: 'https://www.godominicanrepublic.com/destinations/samana', checked: '2026-12-20' }],
  },
  {
    id: 'playa-sosua',
    bookable: false,
    name: { en: 'Playa Sosúa', es: 'Playa Sosúa' },
    body: {
      en: 'A crescent of golden sand about a kilometer long. The bay shelters it from the waves, so the water is calm and shallow, and bars, restaurants and shops line the back of the beach. Weekends and holidays are the busy days.',
      es: 'Una media luna de arena dorada de cerca de un kilómetro. La bahía la protege del oleaje, así que el agua es tranquila y poco profunda, y detrás de la arena hay bares, restaurantes y tiendas. Los fines de semana y feriados son los días de más gente.',
    },
    photo: { src: 'assets/img/activities/playa-sosua.webp' },
    sources: [GODR_BEACH, GODR_SOSUA, DRR],
  },
  {
    id: 'playa-alicia',
    bookable: false,
    name: { en: 'Playa Alicia', es: 'Playa Alicia' },
    body: {
      en: 'The quieter beach, about five minutes on foot from the main one and at the bottom of a long staircase. It faces west, so people come for the sunset.',
      es: 'La playa más tranquila, a unos cinco minutos a pie de la principal y al final de una escalera larga. Mira al oeste, por eso la gente viene a ver el atardecer.',
    },
    photo: { src: 'assets/img/activities/playa-alicia.webp' },
    sources: [GODR_SOSUA, DRR, FOODSTU],
  },
  {
    id: 'snorkel-diving',
    bookable: false,
    name: { en: 'Snorkeling and diving', es: 'Snorkel y buceo' },
    body: {
      en: 'There are reefs near the shore, so a mask and fins are enough to start. Divers go to the Airport Wall, 10 minutes by boat from the bay: a wall of coral that starts at about 10 meters and drops to almost 30, open to every certification level.',
      es: 'Hay arrecifes cerca de la orilla, así que para empezar basta con máscara y aletas. Los buzos van al Airport Wall, a 10 minutos en barco de la bahía: una pared de coral que empieza a unos 10 metros y baja hasta casi 30, para todos los niveles de certificación.',
    },
    photo: { src: 'assets/img/activities/snorkel-diving.webp' },
    sources: [GODR_BEACH, GODR_WALL, DRR],
  },
  {
    id: 'jewish-museum',
    bookable: false,
    name: { en: 'Jewish Museum', es: 'Museo Judío' },
    body: {
      en: 'In the 1940s, Jewish refugees who had fled Nazi Europe settled in Sosúa and built up its dairy and meat industry. The museum, beside the synagogue, tells their story with photographs and letters. Renovation plans were announced in 2026, so check that it is open before you go.',
      es: 'En los años 40, refugiados judíos que huyeron de la Europa nazi se establecieron en Sosúa y levantaron su industria de lácteos y carne. El museo, junto a la sinagoga, cuenta su historia con fotografías y cartas. En 2026 se anunciaron planes para renovarlo, así que confirma que esté abierto antes de ir.',
    },
    photo: { src: 'assets/img/activities/jewish-museum.webp' },
    sources: [GODR_MUSEUM, WIKIPEDIA, DRR],
  },
  {
    id: 'live-music',
    bookable: false,
    page: 'live-music',
    name: { en: 'Live music', es: 'Música en vivo' },
    body: {
      en: 'Bands play on Wednesdays, Fridays and Saturdays, from a poolside barbecue to the stage of the Hard Rock Cafe.',
      es: 'Hay bandas los miércoles, viernes y sábados, desde una barbacoa junto a la piscina hasta el escenario del Hard Rock Cafe.',
    },
    sources: [PASO],
  },
];
