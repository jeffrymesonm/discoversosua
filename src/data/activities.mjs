/**
 * activities.mjs — Things to do in and around Sosúa.
 *
 * "bookable" are the same as on Discover Cabarete: the four the user will sell (2026-12-22), which
 * carry "Booking opens soon", and the three the user chose, the dance classes (2026-12-23), diving
 * with Superior Dive and the rides of Rancho El Contento (2026-12-30): they have a "booking", the site
 * of whoever gives them, which also has the prices. The lowest price of the ranch is the only one
 * written here, because the user asked for the ranch's information. The others are general information, with no prices or named schools: those on the
 * bay and, with "trip", the days out.
 *
 * - "glance": where it is, when to go and what it costs, for the table at the top of the page and
 *   the list in its JSON-LD. Distances and driving times: OpenStreetMap, from the center of Sosúa.
 * - "excursion": it is one of the guide's excursions, by id. Its photo and its price come from
 *   there, so no price is written here.
 * - "post": the article that tells more, by id.
 * - "closed": it cannot be visited for now (the user, 2026-12-27). It has no "glance", so it is not on
 *   the list of things to do, and the home page leaves it out; its card stays and says so.
 * Photo alt texts live in media.mjs, next to the file they describe.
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

const checked = '2026-12-27';
const OSM = { url: 'https://www.openstreetmap.org/directions', checked };
const EXPLORAS = { url: 'https://www.exploras.do/blog/sosua-beach-guide', checked };
const EXCURSIONS_LIST = { by: 'internal', note: 'sgcaribbeantransfertours llms.txt + excursions.html', checked: '2026-12-20' };

export const ACTIVITIES = [
  {
    id: 'playa-sosua',
    bookable: false,
    name: { en: 'Playa Sosúa', es: 'Playa Sosúa' },
    body: {
      en: 'A crescent of golden sand about a kilometer long. The bay shelters it from the waves, so the water is calm and shallow, and bars, restaurants and shops line the back of the beach. Weekends and holidays are the busy days.',
      es: 'Una media luna de arena dorada de cerca de un kilómetro. La bahía la protege del oleaje, así que el agua es tranquila y poco profunda, y detrás de la arena hay bares, restaurantes y tiendas. Los fines de semana y feriados son los días de más gente.',
    },
    glance: {
      where: { en: 'In town, between the two neighborhoods', es: 'En el pueblo, entre los dos barrios' },
      when: { en: 'A weekday morning', es: 'Una mañana entre semana' },
      cost: { en: 'Free; chairs are rented', es: 'Gratis; las sillas se alquilan' },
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
    glance: {
      where: { en: 'Below El Batey, 5 minutes on foot', es: 'Debajo de El Batey, a 5 minutos a pie' },
      when: { en: 'Late afternoon, for the sunset', es: 'Al final de la tarde, por el atardecer' },
      cost: { en: 'Free', es: 'Gratis' },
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
    glance: {
      where: { en: 'From the sand, or 10 minutes by boat', es: 'Desde la arena, o a 10 minutos en barco' },
      when: { en: 'March to September, in the morning', es: 'De marzo a septiembre, por la mañana' },
      cost: { en: 'Free with your own mask; dives are paid', es: 'Gratis con tu máscara; las inmersiones se pagan' },
    },
    post: 'reefs',
    photo: { src: 'assets/img/activities/snorkel-diving.webp' },
    sources: [GODR_BEACH, GODR_WALL, DRR],
  },
  {
    id: 'jewish-museum',
    bookable: false,
    closed: true,
    name: { en: 'Jewish Museum', es: 'Museo Judío' },
    body: {
      en: 'Closed for now. In the 1940s, Jewish refugees who had fled Nazi Europe settled in Sosúa and built up its dairy and meat industry. The museum, beside the synagogue, tells their story with photographs and letters. In 2026 the government gave the first money to renovate it.',
      es: 'Cerrado por el momento. En los años 40, refugiados judíos que huyeron de la Europa nazi se establecieron en Sosúa y levantaron su industria de lácteos y carne. El museo, junto a la sinagoga, cuenta su historia con fotografías y cartas. En 2026 el Gobierno entregó los primeros fondos para renovarlo.',
    },
    post: 'history',
    photo: { src: 'assets/img/activities/jewish-museum.webp' },
    sources: [GODR_MUSEUM, WIKIPEDIA, DRR, { url: 'https://adssosua.com/gobierno-entrega-rd25-millones/', checked }, { by: 'user', checked }],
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
    glance: {
      where: { en: 'Bars and hotels in town', es: 'Bares y hoteles del pueblo' },
      when: { en: 'Wednesday, Friday and Saturday nights', es: 'Miércoles, viernes y sábado de noche' },
      cost: { en: 'Depends on the bar', es: 'Depende del bar' },
    },
    sources: [PASO],
  },
  {
    id: 'catamaran',
    bookable: false,
    excursion: 'catamaran',
    name: { en: 'Go out on a catamaran', es: 'Salir en catamarán' },
    body: {
      en: 'The boats leave from the sand of Playa Sosúa. You rent the whole catamaran for four hours, with your people only and masks to snorkel, so the more you are, the less each one pays.',
      es: 'Los barcos salen de la misma arena de Playa Sosúa. Alquilas el catamarán entero por cuatro horas, solo con tu gente y con máscaras para el snorkel, así que cuantos más sean, menos paga cada uno.',
    },
    glance: {
      where: { en: 'Leaves from Playa Sosúa', es: 'Sale de Playa Sosúa' },
      when: { en: '4 hours at sea', es: '4 horas en el mar' },
    },
    sources: [EXCURSIONS_LIST],
  },
  {
    id: 'laguna-sov',
    bookable: false,
    name: { en: 'Laguna SOV, the water park', es: 'Laguna SOV, el parque acuático' },
    body: {
      en: 'Pools, slides for children and adults, inflatables and a play area with water, all in Sosúa Ocean Village. It is the plan for a day when the children have had enough sand.',
      es: 'Piscinas, toboganes para niños y adultos, inflables y una zona de juegos con agua, dentro de Sosúa Ocean Village. Es el plan para el día en que los niños se cansan de la arena.',
    },
    glance: {
      where: { en: '3 km, on the road to Cabarete', es: 'A 3 km, en la carretera a Cabarete' },
      when: { en: 'Every day, 10 AM to 6 PM', es: 'Todos los días, de 10 AM a 6 PM' },
      cost: { en: 'You pay for a day pass', es: 'Se paga un pase de día' },
    },
    photo: { src: 'assets/img/activities/laguna-sov.webp' },
    sources: [{ url: 'https://lagunasov.do/', checked }, OSM],
  },
  {
    id: 'puerto-plata',
    bookable: false,
    trip: true,
    excursion: 'city-tour',
    name: { en: 'Puerto Plata, the city next door', es: 'Puerto Plata, la ciudad vecina' },
    body: {
      en: 'Half a day is enough for the sixteenth-century fort on the point, the Amber Museum, the central park with its wooden houses and two streets made for photos, one full of umbrellas and the other painted pink. After that comes the beach.',
      es: 'Medio día alcanza para la fortaleza del siglo XVI en la punta, el Museo del Ámbar, el parque central con sus casas de madera y dos calles hechas para la foto, una llena de sombrillas y otra pintada de rosado. Después toca playa.',
    },
    glance: {
      where: { en: '25 km, a little over half an hour by car', es: 'A 25 km, algo más de media hora en carro' },
      when: { en: 'Tuesday to Saturday, with the museums open', es: 'De martes a sábado, con los museos abiertos' },
    },
    sources: [{ url: 'https://www.exploras.do/things-to-do/puerto-plata', checked }, { url: 'https://www.ambermuseum.com/', checked }, OSM],
  },
  {
    id: 'damajagua',
    bookable: false,
    trip: true,
    excursion: 'damajagua',
    post: 'damajagua',
    name: { en: 'Slide down the 27 waterfalls of Damajagua', es: 'Bajar los 27 Charcos de Damajagua' },
    body: {
      en: 'A river in a narrow canyon, with waterfalls that you come down by sliding, jumping or, if you prefer, by a ladder. The guide, the helmet and the life jacket come with the entrance. There are routes of 7, 12 and 27 falls, and you have to be at least 12 years old.',
      es: 'Un río dentro de un cañón estrecho, con saltos que se bajan resbalando, brincando o, si prefieres, por una escalera. El guía, el casco y el chaleco van con la entrada. Hay rutas de 7, 12 y 27 saltos, y se puede ir a partir de los 12 años.',
    },
    glance: {
      where: { en: 'Imbert, 57 km, a little over an hour by car', es: 'Imbert, a 57 km, algo más de una hora en carro' },
      when: { en: 'Early; the last tour leaves at 3 PM', es: 'Temprano; el último tour sale a las 3 PM' },
    },
    sources: [
      { url: 'https://www.exploras.do/blog/27-charcos-de-damajagua-waterfalls-guide', checked },
      { url: 'https://www.godominicanrepublic.com/things-to-do/27-charcos-de-damajagua', checked },
      OSM,
      { by: 'user', checked },
    ],
  },
  {
    id: 'cayo-arena',
    bookable: false,
    trip: true,
    excursion: 'punta-rusia',
    name: { en: 'Snorkel at Cayo Arena', es: 'Snorkel en Cayo Arena' },
    body: {
      en: 'A spot of white sand far from the shore, with a reef that begins a few steps from where you leave your towel. The boat goes out from Punta Rusia, and the day includes lunch.',
      es: 'Un punto de arena blanca lejos de la costa, con un arrecife que empieza a pocos pasos de donde dejas la toalla. El barco sale de Punta Rusia, y el día incluye el almuerzo.',
    },
    glance: {
      where: { en: 'By road to Punta Rusia, then by boat', es: 'Por carretera a Punta Rusia y luego en barco' },
      when: { en: '8:00 AM to 5:30 PM', es: 'De 8:00 AM a 5:30 PM' },
    },
    sources: [{ url: 'https://www.godominicanrepublic.com/things-to-do/cayo-arena', checked }, EXCURSIONS_LIST],
  },
  {
    id: 'horseback',
    bookable: false,
    trip: true,
    excursion: 'horseback',
    name: { en: 'Ride a horse into the sea', es: 'Entrar al mar a caballo' },
    body: {
      en: 'First the countryside, then the beach and at the end the water, all in an hour and a half. They come for you to the hotel, and you ride with other visitors.',
      es: 'Primero el campo, después la playa y al final el agua, todo en hora y media. Te buscan en el hotel, y cabalgas con otros visitantes.',
    },
    glance: {
      where: { en: 'They pick you up at your hotel in Sosúa', es: 'Te recogen en tu hotel de Sosúa' },
      when: { en: 'An hour and a half', es: 'Hora y media' },
    },
    sources: [EXCURSIONS_LIST],
  },
  {
    id: 'cabarete',
    bookable: false,
    trip: true,
    name: { en: 'Cabarete, for the wind and the dinner', es: 'Cabarete, por el viento y la cena' },
    body: {
      en: 'The next town along the coast lives off the wind. Go in the afternoon to see dozens of kites over the water, take a surf or kitesurf lesson if you feel like it, and stay for dinner with the table on the sand.',
      es: 'El pueblo siguiente de la costa vive del viento. Ve por la tarde a ver decenas de cometas sobre el agua, toma una clase de surf o de kitesurf si te animas, y quédate a cenar con la mesa en la arena.',
    },
    glance: {
      where: { en: '14 km, about 20 minutes', es: 'A 14 km, unos 20 minutos' },
      when: { en: 'From the afternoon on', es: 'De la tarde en adelante' },
      cost: { en: 'Free to watch; lessons are paid', es: 'Mirar es gratis; las clases se pagan' },
    },
    photo: { src: 'assets/img/sister.webp' },
    sources: [{ url: 'https://www.godominicanrepublic.com/things-to-do/playa-cabarete', checked }, { url: 'https://en.wikivoyage.org/wiki/Cabarete', checked }, OSM],
  },
  {
    id: 'rio-san-juan',
    bookable: false,
    trip: true,
    name: { en: 'Boat through Laguna Gri-Gri', es: 'En bote por la Laguna Gri-Gri' },
    body: {
      en: 'In the fishing town of Río San Juan you get into a small boat that goes through channels of mangrove, stops at a cave where swallows nest and leaves you at Playa Caletón for a swim in shallow water.',
      es: 'En el pueblo pesquero de Río San Juan te subes a un bote que pasa por canales de manglar, se detiene en una cueva de golondrinas y te deja en Playa Caletón para bañarte en agua baja.',
    },
    glance: {
      where: { en: 'Río San Juan, 64 km, just over an hour by car', es: 'Río San Juan, a 64 km, poco más de una hora en carro' },
      when: { en: 'Any day; toward sunset for the birds', es: 'Cualquier día; hacia el atardecer por las aves' },
      cost: { en: 'You pay for the boat, not for the beach', es: 'Se paga el bote, no la playa' },
    },
    photo: { src: 'assets/img/activities/rio-san-juan.webp' },
    sources: [
      { url: 'https://www.godominicanrepublic.com/things-to-do/laguna-gri-gri', checked },
      { url: 'https://lagunagrigri.com/attractions/playa-caleton/', checked },
      OSM,
    ],
  },
  {
    id: 'scuba-diving',
    bookable: true,
    booking: { site: 'Superior Dive', url: { en: 'https://superiordivesosua.com/scuba-diving-in-sosua-contact-us-at-superior-dive-sosua/', es: 'https://superiordivesosua.com/scuba-diving-in-sosua-contact-us-at-superior-dive-sosua/' } },
    post: 'reefs',
    name: { en: 'Scuba diving with Superior Dive', es: 'Buceo con Superior Dive' },
    body: {
      en: 'Superior Dive is a dive center beside Playa Sosúa. If you have never dived, you can try it in one day: a lesson on land, practice in shallow water and a dive on the reef with your instructor. If you are certified, you go out in a small group, and there are courses to get your card. Always book ahead.',
      es: 'Superior Dive es un centro de buceo al lado de Playa Sosúa. Si nunca has buceado, puedes probar en un día: una clase en tierra, práctica en agua poco profunda y una inmersión en el arrecife con tu instructor. Si ya tienes certificación, sales en grupo pequeño, y también hay cursos para sacarla. Reserva siempre con antelación.',
    },
    glance: {
      where: { en: 'Beside the entrance to Playa Sosúa', es: 'Junto a la entrada de Playa Sosúa' },
      when: { en: 'Monday to Saturday, from 9 AM', es: 'De lunes a sábado, desde las 9 AM' },
      cost: { en: 'See the dive center’s site', es: 'Consulta la web del centro' },
    },
    photo: { src: 'assets/img/activities/scuba-diving.webp' },
    sources: [
      { by: 'user', checked: '2026-12-30' },
      { url: 'https://superiordivesosua.com/', checked: '2026-12-30' },
      { url: 'https://superiordivesosua.com/scuba-discovery-try-diving-one-day-intro/', checked: '2026-12-30' },
    ],
  },
  {
    id: 'dance-classes',
    bookable: true,
    booking: { site: 'Salsa Bachata Cabarete', url: { en: 'https://salsabachatacabarete.com/index-en.html', es: 'https://salsabachatacabarete.com/' } },
    name: { en: 'Dance classes', es: 'Clases de baile' },
    body: {
      en: 'Learn Dominican bachata, salsa or merengue in a private class with Fraimy Pérez, a Dominican teacher. You can start from zero and come on your own. The classes are in Cabarete, about 15 minutes away, and you agree on the day and the meeting point by WhatsApp.',
      es: 'Aprende bachata dominicana, salsa o merengue en una clase privada con el instructor dominicano Fraimy Pérez. No necesitas experiencia ni pareja. Las clases son en Cabarete, a unos 15 minutos, y el día y el punto de encuentro se acuerdan por WhatsApp.',
    },
    glance: {
      where: { en: 'In Cabarete, about 15 minutes away', es: 'En Cabarete, a unos 15 minutos' },
      when: { en: 'Whenever you arrange it', es: 'Cuando lo acuerdes' },
      cost: { en: 'See the teacher’s site', es: 'Consulta la web del instructor' },
    },
    photo: { src: 'assets/img/activities/dance-classes.webp' },
    sources: [{ by: 'user', checked: '2026-12-23' }, { url: 'https://salsabachatacabarete.com/', checked: '2026-12-23' }],
  },
  {
    id: 'horse-ranch',
    bookable: true,
    booking: { site: 'Rancho El Contento', url: { en: 'https://www.ranchoelcontento.com/kontakt/', es: 'https://www.ranchoelcontento.com/kontakt/' } },
    post: 'horse-ranch',
    name: { en: 'Horse rides at Rancho El Contento', es: 'A caballo en Rancho El Contento' },
    body: {
      en: 'Seven rides, from an hour on the beach to a whole day between mountains, river and waterfall, on horses that live loose in a herd. Most are open to beginners, and there is one without galloping for families. They pick you up in Sosúa if you are two or more. Write in English or Spanish, the day before at the latest.',
      es: 'Siete rutas, desde una hora por la playa hasta un día entero entre montañas, río y cascada, con caballos que viven sueltos en manada. La mayoría admite principiantes, y hay una sin galope para familias. Te recogen en Sosúa si son dos o más. Escribe en español o en inglés, como tarde el día antes.',
    },
    glance: {
      where: { en: 'Veragua, some 15 minutes beyond Cabarete', es: 'Veragua, unos 15 minutos después de Cabarete' },
      when: { en: 'From 1 to 7 hours, booked a day ahead', es: 'De 1 a 7 horas, con reserva un día antes' },
      cost: { en: 'from US$50 per person, pickup not included', es: 'desde US$50 por persona, sin la recogida' },
    },
    photo: { src: 'assets/img/activities/horse-ranch.webp' },
    sources: [
      { by: 'user', checked: '2026-12-30' },
      { url: 'https://www.ranchoelcontento.com/preise-und-weitere-infos/', checked: '2026-12-30' },
      { url: 'https://www.ranchoelcontento.com/ueber-uns/', checked: '2026-12-30' },
    ],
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
    glance: {
      where: { en: '74 km to Playa Grande, 92 km to Dudú', es: '74 km hasta Playa Grande, 92 hasta Dudú' },
      when: { en: 'Allow the whole day', es: 'Reserva el día entero' },
      cost: { en: 'Free beach; ask at the lagoon', es: 'Playa gratis; pregunta en la laguna' },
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
    glance: {
      where: { en: 'Samaná Bay, about 180 km away', es: 'Bahía de Samaná, a unos 180 km' },
      when: { en: 'Only from January to March', es: 'Solo de enero a marzo' },
      cost: { en: 'You pay for the boat', es: 'Se paga el barco' },
    },
    photo: { src: 'assets/img/activities/whale-watching.webp' },
    sources: [USER, { url: 'https://www.godominicanrepublic.com/destinations/samana', checked: '2026-12-20' }],
  },
];
