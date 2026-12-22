/** samana.mjs — How to get from Sosúa to Samaná and Las Terrenas: car, guagua, transfer. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'samana',
  slug: { en: 'how-to-get-to-samana-from-sosua', es: 'como-llegar-a-samana-desde-sosua' },
  published: '2026-12-22',
  photo: 'assets/img/blog/samana.webp',
  topic: { en: 'Getting there', es: 'Cómo llegar' },
  title: { en: 'How to get from Sosúa to Samaná', es: 'Cómo llegar a Samaná desde Sosúa' },
  description: {
    en: 'From Sosúa to Samaná or Las Terrenas by car, by guagua or with a driver: distances, driving times, where to change and what to ask before you leave.',
    es: 'De Sosúa a Samaná o Las Terrenas en carro, en guagua o con chofer: distancias, tiempos, dónde se cambia de guagua y qué preguntar antes de salir.',
  },
  h1: { en: 'How to get to Samaná from Sosúa', es: 'Cómo llegar a Samaná desde Sosúa' },
  answer: {
    en: 'Samaná is about 180 km (112 miles) from Sosúa along the coast, some 4 hours by car through Río San Juan, Nagua and Sánchez. Las Terrenas is about 3 hours 40 minutes away. Without a car, take one of the guaguas that come from Puerto Plata, in the early morning or in the early afternoon, and change in Sánchez if you need to. Ask about the times the day before.',
    es: 'Samaná está a unos 180 km de Sosúa por la costa, unas 4 horas en carro por Río San Juan, Nagua y Sánchez. Las Terrenas queda a unas 3 horas y 40 minutos. Sin carro, toma una de las guaguas que vienen de Puerto Plata, temprano por la mañana o a primera hora de la tarde, y cambia en Sánchez si hace falta. Confirma la hora el día antes.',
  },
  sections: [
    {
      id: 'which-samana',
      heading: { en: 'First, which Samaná?', es: 'Primero, ¿a qué parte de Samaná?' },
      body: [
        { p: {
          en: 'Samaná is a town, and also the whole peninsula around it. Where you are going decides the route:',
          es: 'Samaná es un pueblo y también toda la península que lo rodea. La ruta depende de adónde vayas:',
        } },
        { list: [
          { en: '**Samaná town:** the boats for the whales and for Cayo Levantado.', es: '**El pueblo de Samaná:** los barcos para ver las ballenas y para ir a Cayo Levantado.' },
          { en: '**Las Terrenas:** beaches with hotels and restaurants, on the north side.', es: '**Las Terrenas:** playas con hoteles y restaurantes, en el lado norte.' },
          { en: '**El Limón:** the waterfall, between the two.', es: '**El Limón:** la cascada, entre las dos.' },
          { en: '**Las Galeras:** the far end of the peninsula, for Playa Rincón.', es: '**Las Galeras:** la punta de la península, para ir a Playa Rincón.' },
        ] },
      ],
    },
    {
      id: 'by-car',
      heading: { en: 'By car', es: 'En carro' },
      body: [
        { p: {
          en: 'It is one road along the coast as far as Nagua and Sánchez, where it splits: straight on for Samaná, left over the hills for Las Terrenas.',
          es: 'Es una sola carretera por la costa hasta Nagua y Sánchez, donde se divide: recto hacia Samaná, a la izquierda por las lomas hacia Las Terrenas.',
        } },
        { table: {
          caption: { en: 'The road from Sosúa to Samaná, stage by stage', es: 'La carretera de Sosúa a Samaná, por tramos' },
          head: [{ en: 'Stage', es: 'Tramo' }, { en: 'Distance', es: 'Distancia' }],
          rows: [
            ['Sosúa – Cabarete', '15 km'],
            ['Cabarete – Río San Juan', '50 km'],
            ['Río San Juan – Nagua', '44 km'],
            ['Nagua – Sánchez', '38 km'],
            ['Sánchez – Samaná', '33 km'],
          ],
        } },
        { p: {
          en: 'That is about 180 km and 4 hours without stops. Motorbikes, speed bumps and trucks slow you down, so leave early and arrive in daylight. [Laguna Dudú and Playa Grande](page:activities#laguna-dudu-playa-grande) are on the way and make a good break.',
          es: 'Son unos 180 km y 4 horas sin paradas. Las motos, los policías acostados y los camiones retrasan, así que sal temprano y llega de día. [La laguna Dudú y Playa Grande](page:activities#laguna-dudu-playa-grande) quedan de camino y son una buena parada.',
        } },
      ],
    },
    {
      id: 'by-guagua',
      heading: { en: 'By guagua, step by step', es: 'En guagua, paso a paso' },
      body: [
        { p: {
          en: 'There is no official timetable. Travelers and local guides describe two guaguas a day that start in Puerto Plata and follow the coast:',
          es: 'No hay un horario oficial. Los viajeros y las guías locales hablan de dos guaguas al día que salen de Puerto Plata y van por la costa:',
        } },
        { table: {
          caption: { en: 'The two guaguas a day to the peninsula', es: 'Las dos guaguas al día hacia la península' },
          head: [{ en: 'Guagua', es: 'Guagua' }, { en: 'Morning', es: 'Mañana' }, { en: 'Afternoon', es: 'Tarde' }],
          rows: [
            [{ en: 'Leaves Puerto Plata', es: 'Sale de Puerto Plata' }, { en: 'About 5:30 AM', es: 'Hacia las 5:30 a. m.' }, { en: 'About 1 PM', es: 'Hacia la 1 p. m.' }],
            [{ en: 'Passes Cabarete', es: 'Pasa por Cabarete' }, { en: 'About 6:30 AM', es: 'Hacia las 6:30 a. m.' }, { en: 'About 2 PM', es: 'Hacia las 2 p. m.' }],
            [{ en: 'To Las Terrenas', es: 'Hacia Las Terrenas' }, { en: 'Change in Sánchez', es: 'Cambio en Sánchez' }, { en: 'Direct', es: 'Directa' }],
          ],
        } },
        { steps: [
          { en: '**The day before,** ask at your hotel or a guagua driver what time it passes Sosúa. It comes through between Puerto Plata and Cabarete, so before the Cabarete times above.', es: '**El día antes,** pregunta en tu hotel o a un chofer de guagua a qué hora pasa por Sosúa. Pasa entre Puerto Plata y Cabarete, así que antes de las horas de Cabarete de arriba.' },
          { en: '**Wait on the main road** at least 15 minutes early, and flag it down. Sometimes it is full; if so, you will need the next one or another plan.', es: '**Espera en la carretera principal** al menos 15 minutos antes y hazle señas. A veces va llena; si es así, toca esperar la siguiente o buscar otra opción.' },
          { en: '**Say where you are going** when you get on: Samaná, or Sánchez if you have to change.', es: '**Di adónde vas** al subir: Samaná, o Sánchez si tienes que cambiar.' },
          { en: '**In Sánchez,** guaguas to Las Terrenas leave about every 20 minutes from 7 AM to 6 PM and take around half an hour.', es: '**En Sánchez,** las guaguas a Las Terrenas salen más o menos cada 20 minutos, de 7 a. m. a 6 p. m., y tardan cerca de media hora.' },
        ] },
        { p: {
          en: 'Between Las Terrenas and Samaná town there are several guaguas a day by way of El Limón, about an hour.',
          es: 'Entre Las Terrenas y el pueblo de Samaná hay varias guaguas al día por El Limón, de cerca de una hora.',
        } },
      ],
    },
    {
      id: 'with-a-driver',
      heading: { en: 'With a driver', es: 'Con chofer' },
      body: [
        { p: {
          en: 'If you carry a lot of luggage or travel in a group, a private transfer saves you the change and the wait. Agree on the price, the exact town and the stops before you leave. More on [taxis and drivers](page:getting-around#taxi).',
          es: 'Si llevas mucho equipaje o viajan en grupo, un traslado privado te ahorra el cambio y la espera. Acuerda antes de salir el precio, el pueblo exacto y las paradas. Más sobre [taxis y choferes](page:getting-around#taxi).',
        } },
      ],
    },
    {
      id: 'one-day',
      heading: { en: 'Is one day enough?', es: '¿Alcanza con un día?' },
      body: [
        { p: {
          en: 'On your own, hardly: it is about eight hours of road there and back. Sleep there at least one night. In whale season, from January to March, [an organized trip](page:activities#whale-watching) is the practical way to do it in a day.',
          es: 'Por tu cuenta, apenas: son unas ocho horas de carretera entre ida y vuelta. Duerme allá al menos una noche. En temporada de ballenas, de enero a marzo, lo práctico para ir en el día es [una excursión organizada](page:activities#whale-watching).',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'sosua-samana-time',
      question: { en: 'How long does it take to get from Sosúa to Samaná?', es: '¿Cuánto se tarda de Sosúa a Samaná?' },
      answer: {
        en: 'About 4 hours by car to Samaná town, 180 km (112 miles) along the coast, and about 3 hours 40 minutes to Las Terrenas. By guagua, allow longer.',
        es: 'Unas 4 horas en carro hasta el pueblo de Samaná, a 180 km por la costa, y unas 3 horas y 40 minutos hasta Las Terrenas. En guagua, calcula más tiempo.',
      },
    },
    {
      id: 'sosua-samana-bus',
      question: { en: 'Is there a direct bus from Sosúa to Samaná?', es: '¿Hay guagua directa de Sosúa a Samaná?' },
      answer: {
        en: 'There is no bus with an official timetable. Two guaguas a day from Puerto Plata pass through Sosúa toward the peninsula: with the early one you change in Sánchez for Las Terrenas, and the afternoon one goes there directly. Confirm the time the day before.',
        es: 'No hay una guagua con horario oficial. Dos guaguas al día que salen de Puerto Plata pasan por Sosúa hacia la península: con la primera se cambia en Sánchez para ir a Las Terrenas, y la de la tarde va directa. Confirma la hora el día antes.',
      },
    },
  ],
  pages: ['getting-around', 'excursions'],
  next: [{ page: 'getting-around', key: 'link.gettingAround' }, { page: 'excursions', key: 'link.excursions' }],
  sources: [SRC.osm, SRC.cabareteCom, SRC.wikivoyageTerrenas, SRC.keloke, SRC.godrSamana],
};
