/** three-days.mjs — A plan for three days in Sosúa: the bay, a day out and a slow last day. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'three-days',
  slug: { en: 'sosua-itinerary-three-days', es: 'que-ver-en-sosua-en-tres-dias' },
  published: '2026-12-27',
  photo: 'assets/img/pages/tips.webp',
  topic: { en: 'Itinerary', es: 'Itinerario' },
  title: { en: 'Sosúa itinerary: what to do in one, two or three days', es: 'Qué ver en Sosúa en uno, dos o tres días' },
  description: {
    en: 'A plan for Sosúa in one, two or three days: the bay and the sunset, a day out to Damajagua, Cayo Arena or Puerto Plata, and an evening in Cabarete.',
    es: 'Un plan para ver Sosúa en uno, dos o tres días: la bahía y el atardecer, una excursión a Damajagua, Cayo Arena o Puerto Plata, y una noche en Cabarete.',
  },
  h1: { en: 'Sosúa in one, two or three days', es: 'Sosúa en uno, dos o tres días' },
  answer: {
    en: 'With one day in Sosúa, swim and snorkel at Playa Sosúa in the morning, walk through El Batey after lunch and see the sunset from Playa Alicia. With two, add a day out: Damajagua, Cayo Arena or Puerto Plata. With three, go out on a boat or dive, and finish the afternoon in Cabarete with dinner on the sand. If you can, choose days that include a Wednesday, Friday or Saturday, for the live music.',
    es: 'Si tienes un día en Sosúa, nada y haz snorkel en Playa Sosúa por la mañana, pasea por El Batey después de almorzar y mira el atardecer desde Playa Alicia. Con dos, añade una excursión: Damajagua, Cayo Arena o Puerto Plata. Con tres, sal en barco o bucea, y termina la tarde en Cabarete con cena en la arena. Si puedes, elige días que incluyan un miércoles, viernes o sábado, por la música en vivo.',
  },
  sections: [
    {
      id: 'first-day',
      heading: { en: 'First day: the town and its bay', es: 'Primer día: el pueblo y su bahía' },
      body: [
        { steps: [
          { en: '**9 AM, the beach.** Go to [Playa Sosúa](page:activities#playa-sosua) before the people arrive. Rent a mask and go in [by the rocks of the east end](post:reefs).', es: '**9 AM, la playa.** Ve a [Playa Sosúa](page:activities#playa-sosua) antes de que llegue la gente. Alquila una máscara y entra [por las rocas del extremo este](post:reefs).' },
          { en: '**Noon, lunch by the sand.** The new beachfront has dozens of food stalls. Ask for the price of the fish before you order.', es: '**Mediodía, almuerzo junto a la arena.** El paseo nuevo tiene decenas de puestos de comida. Pregunta el precio del pescado antes de pedir.' },
          { en: '**4 PM, the two neighborhoods.** Walk through [El Batey and Los Charamicos](post:neighborhoods) by daylight. The Jewish Museum is closed for now.', es: '**4 PM, los dos barrios.** Camina por [El Batey y Los Charamicos](post:neighborhoods) con luz de día. El Museo Judío está cerrado por el momento.' },
          { en: '**Sunset, Playa Alicia.** Go down the staircase or book a table above, at one of the [restaurants with a view](page:eat).', es: '**Atardecer, Playa Alicia.** Baja por la escalera o reserva mesa arriba, en uno de los [restaurantes con vista](page:eat).' },
          { en: '**Evening.** On Wednesdays, Fridays and Saturdays, [live music](page:live-music).', es: '**Noche.** Los miércoles, viernes y sábados, [música en vivo](page:live-music).' },
        ] },
      ],
    },
    {
      id: 'second-day',
      heading: { en: 'Second day: out of town', es: 'Segundo día: fuera del pueblo' },
      body: [
        { p: {
          en: 'Choose one. Puerto Plata fits in a morning; the other two take most of the day.',
          es: 'Elige una. Puerto Plata cabe en una mañana; las otras dos ocupan casi todo el día.',
        } },
        { table: {
          caption: { en: 'Three trips for the second day', es: 'Tres excursiones para el segundo día' },
          head: [{ en: 'Where', es: 'Adónde' }, { en: 'How far', es: 'Qué tan lejos' }, { en: 'For those who want', es: 'Para quien quiere' }],
          rows: [
            [{ en: '[Damajagua](post:damajagua)', es: '[Damajagua](post:damajagua)' }, { en: '57 km, a little over an hour', es: '57 km, algo más de una hora' }, { en: 'To get wet, climb and jump', es: 'Mojarse, subir y saltar' }],
            [{ en: '[Cayo Arena](page:excursions#punta-rusia)', es: '[Cayo Arena](page:excursions#punta-rusia)' }, { en: 'From 8:00 AM to 5:30 PM, with pickup', es: 'De 8:00 AM a 5:30 PM, con recogida' }, { en: 'Clear water and fish', es: 'Agua clara y peces' }],
            [{ en: '[Puerto Plata](page:activities#puerto-plata)', es: '[Puerto Plata](page:activities#puerto-plata)' }, { en: '25 km, a little over half an hour', es: '25 km, algo más de media hora' }, { en: 'Museums, history and a city', es: 'Museos, historia y ciudad' }],
          ],
        } },
      ],
    },
    {
      id: 'third-day',
      heading: { en: 'Third day: the sea and Cabarete', es: 'Tercer día: el mar y Cabarete' },
      body: [
        { list: [
          { en: '**In the morning, on the water.** A [catamaran](page:excursions#catamaran) if you are a group, or a dive with one of the centers of El Batey. If you fly the next day, remember to leave [at least 18 hours after the last dive](post:reefs).', es: '**Por la mañana, al agua.** Un [catamarán](page:excursions#catamaran) si van en grupo, o una inmersión con uno de los centros de El Batey. Si vuelas al día siguiente, recuerda dejar [al menos 18 horas desde la última inmersión](post:reefs).' },
          { en: '**In the afternoon, Cabarete.** It is 14 km by [guagua or taxi](page:getting-around). You will see the kites with the best wind of the day.', es: '**Por la tarde, Cabarete.** Son 14 km en [guagua o taxi](page:getting-around). Verás las cometas con el mejor viento del día.' },
          { en: '**For dinner, stay there.** Many restaurants put the tables on the sand. Come back by taxi.', es: '**Para cenar, quédate allí.** Muchos restaurantes ponen las mesas en la arena. Vuelve en taxi.' },
        ] },
      ],
    },
    {
      id: 'changes',
      heading: { en: 'How to adapt it', es: 'Cómo adaptarlo' },
      body: [
        { list: [
          { en: '**If it rains,** change the beach for [these plans](post:rainy-days) and move Damajagua to the driest day.', es: '**Si llueve,** cambia la playa por [estos planes](post:rainy-days) y pasa Damajagua al día más seco.' },
          { en: '**With children under 12,** change Damajagua for the water park or for the boat of Laguna Gri-Gri. There is more in [Sosúa with children](post:with-kids).', es: '**Con niños menores de 12 años,** cambia Damajagua por el parque acuático o por el bote de la Laguna Gri-Gri. Hay más en [Sosúa con niños](post:with-kids).' },
          { en: '**With a fourth day,** follow the coast to the east: Playa Caletón and Playa Grande are among [the beaches worth the road](post:beaches).', es: '**Con un cuarto día,** sigue la costa hacia el este: Playa Caletón y Playa Grande están entre [las playas que valen la carretera](post:beaches).' },
        ] },
      ],
    },
  ],
  faqs: [
    {
      id: 'days-in-sosua',
      question: { en: 'How many days should I spend in Sosúa?', es: '¿Cuántos días conviene quedarse en Sosúa?' },
      answer: {
        en: 'One day is enough for the two beaches and the town. With three you can add a day trip, a boat or a dive, and an evening in Cabarete. Divers usually want more, because there are close to 20 sites.',
        es: 'Un día alcanza para las dos playas y el pueblo. Con tres puedes añadir una excursión, un barco o una inmersión y una noche en Cabarete. Quien bucea suele querer más, porque hay cerca de 20 sitios.',
      },
    },
    {
      id: 'sosua-in-one-day',
      question: { en: 'Can you see Sosúa in one day from Puerto Plata?', es: '¿Se puede ver Sosúa en un día desde Puerto Plata?' },
      answer: {
        en: 'Yes. It is 25 km, a little over half an hour by car, and guaguas run between the two towns. Spend the morning at Playa Sosúa and leave after the sunset at Playa Alicia, by taxi, because at night there are few guaguas.',
        es: 'Sí. Son 25 km, algo más de media hora en carro, y hay guaguas entre los dos pueblos. Pasa la mañana en Playa Sosúa y vete después del atardecer en Playa Alicia, en taxi, porque de noche hay pocas guaguas.',
      },
    },
  ],
  pages: ['activities', 'excursions'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'excursions', key: 'link.excursions' }],
  sources: [SRC.exploras, SRC.wikivoyageSosua, SRC.explorasPuertoPlata, SRC.exploras27, SRC.ssi, SRC.music, SRC.wikivoyageCabarete, SRC.osm],
};
