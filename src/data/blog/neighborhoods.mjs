/** neighborhoods.mjs — El Batey and Los Charamicos, the beach between them and Playa Alicia. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'neighborhoods',
  slug: { en: 'el-batey-and-los-charamicos', es: 'el-batey-y-los-charamicos' },
  published: '2026-12-22',
  photo: 'assets/img/blog/el-batey-los-charamicos.webp',
  topic: { en: 'The town', es: 'El pueblo' },
  title: { en: 'El Batey and Los Charamicos: Sosúa’s two sides', es: 'El Batey y Los Charamicos: los dos lados de Sosúa' },
  description: {
    en: 'Sosúa is two towns joined by a beach: El Batey, with the hotels, and Los Charamicos, the older Dominican side. What each is like and which to stay in.',
    es: 'Sosúa son dos pueblos unidos por una playa: El Batey, con los hoteles, y Los Charamicos, el lado dominicano más antiguo. Cómo es cada uno y dónde quedarse.',
  },
  h1: { en: 'El Batey and Los Charamicos', es: 'El Batey y Los Charamicos' },
  answer: {
    en: 'Playa Sosúa has a neighborhood at each end. El Batey, to the east, was built by the Jewish settlers in the 1940s and is where most hotels, restaurants and shops are. Los Charamicos, to the west, is older and more local. First-time visitors usually stay in El Batey, and you can walk from one to the other along the beach.',
    es: 'Playa Sosúa tiene un barrio en cada extremo. El Batey, al este, lo construyeron los colonos judíos en los años 40 y es donde están casi todos los hoteles, restaurantes y tiendas. Los Charamicos, al oeste, es más antiguo y más local. Quien viene por primera vez suele quedarse en El Batey, y se puede ir de uno a otro caminando por la playa.',
  },
  sections: [
    {
      id: 'compare',
      heading: { en: 'The two sides at a glance', es: 'Los dos lados, de un vistazo' },
      body: [
        { table: {
          caption: { en: 'El Batey and Los Charamicos compared', es: 'El Batey y Los Charamicos comparados' },
          head: [{ en: 'Neighborhood', es: 'Barrio' }, 'El Batey', 'Los Charamicos'],
          rows: [
            [{ en: 'Where', es: 'Dónde' }, { en: 'East end of the beach', es: 'Extremo este de la playa' }, { en: 'West end of the beach', es: 'Extremo oeste de la playa' }],
            [{ en: 'Origin', es: 'Origen' }, { en: 'Built by the Jewish settlers from 1940', es: 'Construido por los colonos judíos desde 1940' }, { en: 'A Dominican town from before 1940', es: 'Un pueblo dominicano anterior a 1940' }],
            [{ en: 'What it is like', es: 'Cómo es' }, { en: 'Hotels, restaurants, shops, dive centers', es: 'Hoteles, restaurantes, tiendas, centros de buceo' }, { en: 'Homes, corner stores, music, local bars', es: 'Casas, colmados, música, bares de barrio' }],
            [{ en: 'Go for', es: 'Para qué ir' }, { en: 'Playa Alicia, live music, dinner', es: 'Playa Alicia, la música en vivo, la cena' }, { en: 'Everyday Dominican life', es: 'La vida dominicana de todos los días' }],
          ],
        } },
      ],
    },
    {
      id: 'el-batey',
      heading: { en: 'El Batey, the settlers’ side', es: 'El Batey, el lado de los colonos' },
      body: [
        { p: {
          en: 'In the Dominican Republic a batey is the camp of a plantation. This one belonged to the United Fruit Company, which grew bananas here until 1916. [The Jewish refugees who came in 1940](post:history) built their town on the same spot and kept the name.',
          es: 'En la República Dominicana, un batey es el campamento de una plantación. Este era de la United Fruit Company, que cultivó guineo aquí hasta 1916. [Los refugiados judíos que llegaron en 1940](post:history) levantaron su pueblo en el mismo lugar y conservaron el nombre.',
        } },
        { p: {
          en: 'Today it is the tourist side: a few walkable streets with most of the hotels, [the restaurants](page:eat), [the live music](page:live-music) and the small wooden synagogue next to the Jewish Museum, which is closed for now. The cliff-top restaurants look over Playa Alicia, where the sun goes down.',
          es: 'Hoy es el lado turístico: unas pocas calles que se caminan, con la mayoría de los hoteles, [los restaurantes](page:eat), [la música en vivo](page:live-music) y la pequeña sinagoga de madera junto al Museo Judío, cerrado por el momento. Los restaurantes del acantilado miran a Playa Alicia, por donde se pone el sol.',
        } },
      ],
    },
    {
      id: 'los-charamicos',
      heading: { en: 'Los Charamicos, the older side', es: 'Los Charamicos, el lado más antiguo' },
      body: [
        { photo: 'assets/img/pages/getting-around.webp' },
        { p: {
          en: 'Dominicans lived in Los Charamicos before the settlers arrived. It is a dense neighborhood of narrow streets, small homes and corner stores, and the beach at its feet is the loudest and most local part of the bay, above all on Sundays.',
          es: 'En Los Charamicos vivían dominicanos antes de que llegaran los colonos. Es un barrio denso, de calles estrechas, casas pequeñas y colmados, y la playa que queda a sus pies es la parte más ruidosa y más local de la bahía, sobre todo los domingos.',
        } },
        { p: {
          en: 'Go by day, have something to drink, buy some fruit. At night keep to the main streets, as you would in any neighborhood you don’t know, and [take a taxi](page:getting-around#taxi) back.',
          es: 'Ve de día, tómate algo, compra fruta. De noche quédate en las calles principales, como harías en cualquier barrio que no conoces, y [vuelve en taxi](page:getting-around#taxi).',
        } },
      ],
    },
    {
      id: 'the-beach-between',
      heading: { en: 'The beach that joins them', es: 'La playa que los une' },
      body: [
        { p: {
          en: 'Playa Sosúa is a crescent of about a kilometer, so crossing it on foot takes some fifteen minutes. In April 2026 a new beachfront opened behind the sand: a terraced plaza with 79 spaces for food, crafts and bars, public restrooms and a small park. If you came before then, you will find it changed.',
          es: 'Playa Sosúa es una media luna de cerca de un kilómetro, así que cruzarla a pie toma unos quince minutos. En abril de 2026 se inauguró detrás de la arena un frente nuevo: una plaza en terrazas con 79 locales de comida, artesanía y bares, baños públicos y un pequeño parque. Si viniste antes, la vas a encontrar cambiada.',
        } },
      ],
    },
    {
      id: 'playa-alicia',
      heading: { en: 'Playa Alicia, the beach that appeared', es: 'Playa Alicia, la playa que apareció' },
      body: [
        { p: {
          en: 'At the start of this century there was no beach below El Batey, only a cliff with several meters of water at its foot. Around 2002 or 2003 the sea began to leave sand there, year after year, until there was a beach. Local people credit storms and currents; a Dominican geologist also points to movements of the earth’s crust.',
          es: 'A principios de este siglo no había playa debajo de El Batey, solo un acantilado con varios metros de agua al pie. Hacia 2002 o 2003, el mar empezó a dejar arena allí, año tras año, hasta formar una playa. La gente del lugar lo atribuye a las tormentas y las corrientes; un geólogo dominicano señala también movimientos de la corteza terrestre.',
        } },
        { p: {
          en: 'What the sea gives it can take back: Hurricane María carried off much of the sand in 2017, and the width of [Playa Alicia](page:activities/playa-alicia) still changes.',
          es: 'Lo que el mar da, lo puede quitar: el huracán María se llevó buena parte de la arena en 2017, y el ancho de [Playa Alicia](page:activities/playa-alicia) sigue cambiando.',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'where-to-stay',
      question: { en: 'Which part of Sosúa is best to stay in?', es: '¿En qué parte de Sosúa conviene quedarse?' },
      answer: {
        en: 'El Batey, for a first visit: most hotels and restaurants are there, and you can walk to Playa Sosúa and Playa Alicia. Los Charamicos is a residential neighborhood, better for a visit by day.',
        es: 'En El Batey, para una primera visita: allí están la mayoría de los hoteles y restaurantes, y se llega a pie a Playa Sosúa y a Playa Alicia. Los Charamicos es un barrio residencial, mejor para visitarlo de día.',
      },
    },
    {
      id: 'how-old-is-playa-alicia',
      question: { en: 'How old is Playa Alicia?', es: '¿Cuántos años tiene Playa Alicia?' },
      answer: {
        en: 'A little over twenty. Sand began to build up against the cliff around 2002 or 2003, where before there was only deep water.',
        es: 'Poco más de veinte. La arena empezó a acumularse contra el acantilado hacia 2002 o 2003, donde antes solo había agua profunda.',
      },
    },
    {
      id: 'why-batey',
      question: { en: 'Why is the center of Sosúa called El Batey?', es: '¿Por qué el centro de Sosúa se llama El Batey?' },
      answer: {
        en: 'Because the United Fruit Company had its batey, the workers’ camp of its banana plantation, on that spot in the early 20th century.',
        es: 'Porque la United Fruit Company tuvo allí su batey, el campamento de su plantación de guineo, a principios del siglo XX.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'live-music', key: 'link.music' }],
  sources: [SRC.museumBeach, SRC.wikipediaEn, SRC.wikipediaEs, SRC.exploras, SRC.frommers, SRC.godrBeach],
};
