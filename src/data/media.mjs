/**
 * media.mjs — Every photo of the site: what it shows (its alt text, in both languages) and its credit.
 *
 * Owner: photos from the operator's own sites (tours, boats, whales, Playa Sosúa from the air, snorkeling).
 * Rancho El Contento: photos from the ranch's own site, shown to send people to it (the user's decision,
 * 2026-12-30). They belong to the ranch and have no free license, so the pages name it under them. If it
 * asks to take them down, put drawings in their place (src/data/photos-needed.mjs).
 * The rest come from Wikimedia Commons, Flickr and the WordPress photo directory, December 2026, and were taken
 * in the place they are shown for (`taken`); what has no such photo yet shows a drawing
 * (src/data/photos-needed.mjs). CC0 and public domain photos need no credit. Creative Commons photos
 * that ask for one (BY, BY-SA) carry `licenseUrl`: the pages then print the author and the license
 * under them (photoNote), and the About page lists them all (photoCredits). Only licenses that allow
 * ads on the page and cropping: no NC, no ND.
 * `place`: a place worth naming next to the photo; the pages print "Photo: <place>" under it.
 */

import { neededPhoto } from './photos-needed.mjs';

/** The photo of the home page, which also stands for the pages without one when they are shared. */
const HOME_PHOTO = 'assets/img/hero-poster.webp';

const owner = { license: 'Owner' };
const cc0 = (url, author = null) => ({ license: 'CC0', url, author });
const pd = (url, author = null) => ({ license: 'Public domain', url, author });
const RANCH = { en: 'Rancho El Contento', es: 'Rancho El Contento' };
/** A photo of the ranch, by its file name on the ranch's site. */
const ranch = (file) => ({ license: 'Rancho El Contento', author: 'Rancho El Contento', url: `https://www.ranchoelcontento.com/wp-content/uploads/2020/10/${file}`, taken: 'Rancho El Contento' });
/** A Creative Commons license that asks for the credit, e.g. cc('BY-SA', '3.0', url, author). */
const cc = (kind, version, url, author) => ({ license: `CC ${kind} ${version}`, licenseUrl: `https://creativecommons.org/licenses/${kind.toLowerCase()}/${version}/`, url, author });

/** Where a photo that is not the owner's was taken: a test keeps out the ones from other places. */
const taken = (place, credit) => ({ ...credit, taken: place });

/** Sources, by the short name used below. */
const SRC = {
  // Sosúa
  bay: taken('Sosúa', pd('https://commons.wikimedia.org/wiki/File:Sosua_beach.jpg', 'Reimarhoven')),
  beachUmbrellas: taken('Sosúa', pd('https://commons.wikimedia.org/wiki/File:Sosua.jpg', 'Adolfo Gell')),
  charamicos: taken('Sosúa', pd('https://commons.wikimedia.org/wiki/File:Los-charamicos.jpg', 'Reimar Hoven')),
  headland: taken('Sosúa', cc0('https://wordpress.org/photos/photo/28968b2939/', 'Nikul Valani')),
  playaAlicia: taken('Sosúa', { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', url: 'https://commons.wikimedia.org/wiki/File:Sos%C3%BAa_-_Playa_Alicia_0413.JPG', author: 'Phyrexian' }),
  museum: taken('Sosúa', { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', url: 'https://commons.wikimedia.org/wiki/File:Sos%C3%BAa_-_Sinagoga_0388.jpg', author: 'Phyrexian' }),
  coral: taken('Sosúa', { license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', url: 'https://commons.wikimedia.org/wiki/File:Leptogorgia_virgulata,_Sosua.jpg', author: 'Rob' }),
  settlersWorkshop: taken('Sosúa', cc0('https://commons.wikimedia.org/wiki/File:Jewish_refugees_in_Sos%C3%BAa_work_in_a_straw_factory_making_handbags_for_export_to_the_United_States.jpg')),
  townAerial: taken('Sosúa', cc('BY-SA', '3.0', 'https://commons.wikimedia.org/wiki/File:City_of_Sosua,_Dominican_Republic,_Aerial_View.jpg', 'Alub70')),
  beachBlog: taken('Sosúa', cc('BY', '2.0', 'https://commons.wikimedia.org/wiki/File:Sosua_Beach_Dominican_Republic.jpg', 'stupidding')),
  // Eating, getting around and the pictures of the home page
  terrace: taken('Sosúa', cc('BY', '2.0', 'https://commons.wikimedia.org/wiki/File:Dominican_Republic_(340385561).jpg', 'Sandra Cohen-Rose and Colin Rose')),
  fruitTruck: taken('Sosúa', cc('BY-SA', '2.0', 'https://www.flickr.com/photos/sacaleprovecho/7922229714/', 'Sacale Provecho')),
  marketStalls: taken('Sosúa', cc('BY', '3.0', 'https://commons.wikimedia.org/wiki/File:Sosua_Beach_market_stalls_-_panoramio.jpg', 'Scotia')),
  cactus: taken('Sosúa', cc('BY-SA', '4.0', 'https://commons.wikimedia.org/wiki/File:Sos%C3%BAa_-_Playa_Alicia_0445.JPG', 'Phyrexian')),
  // Day trips and the dish of the cooking class (its place is printed next to the photo)
  dudu: taken('Cabrera', cc('BY', '2.0', 'https://www.flickr.com/photos/gosheshe/2359528937/', 'gosheshe')),
  caleton: taken('Río San Juan', cc('BY-SA', '2.0', 'https://commons.wikimedia.org/wiki/File:Playa_Rio_San_Juan_-_Caleton.jpg', 'Sacale Provecho')),
  sancocho: taken('Punta Cana', cc('BY-SA', '4.0', 'https://commons.wikimedia.org/wiki/File:Sancocho_Dominicano.jpg', 'LittleT889')),
  // Elsewhere
  lasTerrenas: taken('Samaná', cc('BY-SA', '3.0', 'https://commons.wikimedia.org/wiki/File:Las_Terrenas_beach_7.JPG', 'Captain-tucker')),
  northCoastBeach: taken('Cabarete', cc0('https://commons.wikimedia.org/w/index.php?curid=66390160', 'tavarez88 (Pixabay)')),
};

const SHOWS = {
  aerial: { en: 'Playa Sosúa from the air: the turquoise bay, rows of umbrellas on the sand and the hotels of the town behind', es: 'Playa Sosúa desde el aire: la bahía turquesa, filas de sombrillas en la arena y los hoteles del pueblo detrás' },
  town: { en: 'Sosúa from the air: the town on the cliff, Playa Alicia below it and the bay of Playa Sosúa behind', es: 'Sosúa desde el aire: el pueblo sobre el acantilado, Playa Alicia al pie y la bahía de Playa Sosúa detrás' },
  bay: { en: 'Sosúa bay seen from the cliff, with the beach on the far side', es: 'La bahía de Sosúa vista desde el acantilado, con la playa al otro lado' },
  headland: { en: 'A golden beach in Sosúa below a headland with hotels', es: 'Una playa dorada de Sosúa al pie de un saliente con hoteles' },
  snorkel: { en: 'A snorkeler underwater, surrounded by striped fish', es: 'Una persona haciendo snorkel bajo el agua, rodeada de peces rayados' },
  charamicos: { en: 'A street in Los Charamicos, Sosúa, with a motorbike and a red pickup', es: 'Una calle de Los Charamicos, en Sosúa, con una moto y una camioneta roja' },
  puntaRusia: { en: 'Aerial view of the Cayo Arena sandbar, ringed by reef and turquoise water', es: 'Vista aérea del banco de arena de Cayo Arena, rodeado de arrecife y agua turquesa' },
  libreterre: { en: 'The Libreterre 52 ft catamaran anchored in clear water off a beach', es: 'El catamarán Libreterre de 52 pies anclado en agua clara frente a una playa' },
};

export const MEDIA = [
  // Tour photos (owner)
  { file: 'assets/img/excursions/city-tour.webp', credit: owner, shows: { en: 'The gazebo in Puerto Plata’s central park', es: 'La glorieta del parque central de Puerto Plata' } },
  { file: 'assets/img/excursions/punta-rusia.webp', credit: owner, shows: SHOWS.puntaRusia },
  { file: 'assets/img/excursions/damajagua.webp', credit: owner, shows: { en: 'A group in helmets and life jackets in a turquoise pool of Damajagua, below a small waterfall between rock walls', es: 'Un grupo con casco y chaleco en una poza turquesa de Damajagua, al pie de un salto de agua entre paredes de roca' } },
  { file: 'assets/img/excursions/horseback.webp', credit: owner, shows: { en: 'A group on horseback on the beach', es: 'Un grupo a caballo en la playa' } },
  { file: 'assets/img/excursions/boat-ocean-king.webp', credit: owner, shows: { en: 'The Ocean King IV catamaran at anchor', es: 'El catamarán The Ocean King IV anclado' } },
  { file: 'assets/img/excursions/boat-fp43.webp', credit: owner, shows: { en: 'The Fountaine Pajot 43 ft catamaran at sea', es: 'El catamarán Fountaine Pajot de 43 pies en el mar' } },
  { file: 'assets/img/excursions/boat-libreterre.webp', credit: owner, shows: SHOWS.libreterre },
  { file: 'assets/img/excursions/boat-cat-jacuzzi.webp', credit: owner, shows: { en: 'The jacuzzi on the deck of a catamaran', es: 'El jacuzzi en la cubierta de un catamarán' } },
  { file: 'assets/img/pages/excursions.webp', credit: owner, shows: SHOWS.puntaRusia },

  // Brand (the logo the owner supplied)
  { file: 'assets/img/logo.webp', credit: owner, shows: { en: 'Discover Sosúa logo: palm trees, the sun and the bay above the name', es: 'Logotipo de Discover Sosúa: palmeras, el sol y la bahía sobre el nombre' } },

  // Home
  { file: 'assets/img/hero-poster.webp', credit: owner, shows: SHOWS.aerial },
  { file: 'assets/img/snorkel.webp', credit: owner, shows: SHOWS.snorkel },
  { file: 'assets/img/sister.webp', credit: SRC.northCoastBeach, shows: { en: 'Bathers in the sea on a palm-lined beach of the Dominican north coast', es: 'Bañistas en el mar de una playa con palmeras en la costa norte dominicana' } },
  { file: 'assets/img/intro/1.webp', credit: SRC.bay, shows: SHOWS.bay },
  { file: 'assets/img/intro/4.webp', credit: owner, shows: SHOWS.snorkel },
  { file: 'assets/img/intro/5.webp', credit: SRC.headland, shows: SHOWS.headland },
  { file: 'assets/img/trail/1.webp', credit: SRC.beachUmbrellas, shows: { en: 'Umbrellas under the trees along Playa Sosúa', es: 'Sombrillas bajo los árboles a lo largo de Playa Sosúa' } },
  { file: 'assets/img/trail/3.webp', credit: owner, shows: { en: 'The Libreterre catamaran anchored in Sosúa bay, with the hotels behind', es: 'El catamarán Libreterre anclado en la bahía de Sosúa, con los hoteles detrás' } },
  { file: 'assets/img/trail/4.webp', credit: owner, shows: SHOWS.snorkel },
  { file: 'assets/img/trail/6.webp', credit: SRC.charamicos, shows: SHOWS.charamicos },
  { file: 'assets/img/trail/2.webp', credit: SRC.terrace, shows: { en: 'A white gazebo and terrace over the sea in Sosúa, with the cliffs behind', es: 'Una terraza y una glorieta blancas sobre el mar en Sosúa, con los acantilados detrás' } },
  { file: 'assets/img/trail/5.webp', credit: SRC.marketStalls, shows: { en: 'Gift stalls under the trees of Playa Sosúa', es: 'Puestos de recuerdos bajo los árboles de Playa Sosúa' } },
  { file: 'assets/img/trail/7.webp', credit: SRC.coral, shows: { en: 'Golden branching coral and a blue sea fan on a reef in Sosúa', es: 'Coral dorado en ramas y un abanico de mar azul en un arrecife de Sosúa' } },
  { file: 'assets/img/trail/8.webp', credit: SRC.cactus, shows: { en: 'A cactus among the rocks of Playa Alicia, with the sea behind', es: 'Un cactus entre las rocas de Playa Alicia, con el mar detrás' } },

  // Page headers
  { file: 'assets/img/pages/activities.webp', credit: SRC.bay, shows: SHOWS.bay },
  { file: 'assets/img/pages/getting-around.webp', credit: SRC.charamicos, shows: SHOWS.charamicos },
  { file: 'assets/img/pages/services.webp', credit: SRC.townAerial, shows: SHOWS.town },
  { file: 'assets/img/pages/tips.webp', credit: SRC.headland, shows: SHOWS.headland },
  { file: 'assets/img/pages/blog.webp', credit: SRC.beachBlog, shows: { en: 'Playa Sosúa: clear turquoise water, a few bathers and the hotels on the headland across the bay', es: 'Playa Sosúa: agua turquesa y clara, algunos bañistas y los hoteles sobre el saliente al otro lado de la bahía' } },
  { file: 'assets/img/pages/eat.webp', credit: SRC.terrace, shows: { en: 'A white gazebo and terrace over the sea in Sosúa, with the cliffs behind', es: 'Una terraza y una glorieta blancas sobre el mar en Sosúa, con los acantilados detrás' } },

  // Blog
  { file: 'assets/img/blog/sosua-history.webp', credit: SRC.settlersWorkshop, shows: { en: 'Settlers at long rows of tables in the straw bag workshop of Sosúa, in the 1940s', es: 'Colonos ante largas filas de mesas en el taller de bolsos de paja de Sosúa, en los años 40' } },
  { file: 'assets/img/blog/el-batey-los-charamicos.webp', credit: SRC.townAerial, shows: SHOWS.town },
  { file: 'assets/img/blog/snorkeling-diving.webp', credit: SRC.coral, shows: { en: 'Golden branching coral and a blue sea fan on a reef in Sosúa', es: 'Coral dorado en ramas y un abanico de mar azul en un arrecife de Sosúa' } },
  { file: 'assets/img/blog/samana.webp', credit: SRC.lasTerrenas, place: { en: 'Las Terrenas, Samaná', es: 'Las Terrenas, Samaná' }, shows: { en: 'A beach in Las Terrenas, with palm trees leaning over the sand', es: 'Una playa de Las Terrenas, con palmeras inclinadas sobre la arena' } },
  { file: 'assets/img/blog/public-transport.webp', credit: SRC.fruitTruck, shows: { en: 'A pickup loaded with fruit next to the road sign to Los Charamicos, Playa Sosúa, El Batey and Cabarete', es: 'Una camioneta cargada de frutas junto al letrero de la carretera a Los Charamicos, Playa Sosúa, El Batey y Cabarete' } },
  { file: 'assets/img/blog/horse-ranch.webp', credit: ranch('b9d58d61-e695-4dbb-a214-6ee9a4434460.jpg'), place: RANCH, shows: { en: 'A rider on a brown horse standing in a calm river, with a dog beside them in the water', es: 'Una persona sobre un caballo marrón, parado en un río tranquilo, con un perro al lado en el agua' } },

  // Activities
  { file: 'assets/img/activities/neighborhood-tour.webp', credit: SRC.charamicos, shows: SHOWS.charamicos, place: { en: 'Los Charamicos, Sosúa', es: 'Los Charamicos, Sosúa' } },
  { file: 'assets/img/activities/horse-ranch.webp', credit: ranch('3d4cc553-61dd-4cc4-ba45-8f9415503e4d.jpg'), place: RANCH, shows: { en: 'A rider seen from behind on a brown horse, crossing a clear, shallow river', es: 'Una persona de espaldas sobre un caballo marrón cruza un río claro y poco profundo' } },
  { file: 'assets/img/activities/whale-watching.webp', credit: owner, shows: { en: 'A humpback whale leaping out of the sea', es: 'Una ballena jorobada saltando fuera del mar' } },
  { file: 'assets/img/activities/playa-sosua.webp', credit: owner, shows: SHOWS.aerial },
  { file: 'assets/img/activities/playa-alicia.webp', credit: SRC.playaAlicia, shows: { en: 'Playa Alicia with blue umbrellas on the sand and mountains across the bay', es: 'Playa Alicia con sombrillas azules en la arena y montañas al otro lado de la bahía' } },
  { file: 'assets/img/activities/snorkel-diving.webp', credit: SRC.coral, shows: { en: 'Golden branching coral and a blue sea fan against the dark water of Sosúa', es: 'Coral dorado en ramas y un abanico de mar azul sobre el agua oscura de Sosúa' } },
  { file: 'assets/img/activities/jewish-museum.webp', credit: SRC.museum, shows: { en: 'The garden and the wooden buildings of the Jewish Museum of Sosúa', es: 'El jardín y las casas de madera del Museo Judío de Sosúa' } },
  { file: 'assets/img/activities/dominican-cooking.webp', credit: SRC.sancocho, place: { en: 'Punta Cana', es: 'Punta Cana' }, shows: { en: 'A bowl of sancocho, the Dominican stew, with corn and a side of white rice', es: 'Un plato de sancocho dominicano con mazorca y arroz blanco al lado' } },
  { file: 'assets/img/activities/laguna-dudu-playa-grande.webp', credit: SRC.dudu, shows: { en: 'Laguna Dudú: still, dark water below a rock wall covered in trees', es: 'La Laguna Dudú: agua oscura y quieta al pie de una pared de roca cubierta de árboles' } },
  { file: 'assets/img/activities/rio-san-juan.webp', credit: SRC.caleton, shows: { en: 'Playa Caletón, in Río San Juan: golden sand, turquoise water and a green cliff', es: 'Playa Caletón, en Río San Juan: arena dorada, agua turquesa y un acantilado verde' } },
];

/**
 * Looks up a photo.
 * @param {string} file - Path from the site root, e.g. "assets/img/hero-poster.webp".
 * @returns {{file: string, credit: object, shows: {en: string, es: string}}} The entry.
 * @throws {Error} When the file is not listed, so no photo ships without an alt text.
 */
export function media(file) {
  const entry = MEDIA.find((m) => m.file === file);
  if (!entry) throw new Error(`No MEDIA entry for ${file}`);
  return entry;
}

/**
 * @param {string} file - Path from the site root.
 * @returns {boolean} Whether the site has this photo.
 */
export function hasPhoto(file) {
  return MEDIA.some((m) => m.file === file);
}

/**
 * The photo that stands for a page where a drawing cannot: social previews and search results.
 * @param {string} file - Path of the page's photo from the site root.
 * @returns {string} The same photo, or the home page's while it is still to take.
 * @throws {Error} When the file is on neither list.
 */
export function shareImage(file) {
  return neededPhoto(file) ? HOME_PHOTO : media(file).file;
}

/**
 * The photos whose license asks for a credit, for the list on the About page: one entry per photo,
 * even when the site shows several crops of it.
 * @returns {object[]} Entries of MEDIA.
 */
export function photoCredits() {
  return MEDIA.filter((m, i) => m.credit.licenseUrl && MEDIA.findIndex((o) => o.credit.url === m.credit.url) === i);
}
