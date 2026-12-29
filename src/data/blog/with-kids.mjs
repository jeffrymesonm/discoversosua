/** with-kids.mjs — Sosúa with children: the bay, a water park, trips that work with them and those that do not. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'with-kids',
  slug: { en: 'sosua-with-children', es: 'sosua-con-ninos' },
  published: '2026-12-27',
  photo: 'assets/img/pages/blog.webp',
  topic: { en: 'Families', es: 'Familias' },
  title: { en: 'Sosúa with children: what works and what to skip', es: 'Sosúa con niños: qué hacer y qué saltarse' },
  description: {
    en: 'Sosúa with children: why the bay suits them, a water park 3 km away, where to eat while they play, day trips by age and what is better skipped.',
    es: 'Sosúa con niños: por qué la bahía les va bien, un parque acuático a 3 km, dónde comer mientras juegan, excursiones según la edad y qué es mejor saltarse.',
  },
  h1: { en: 'Sosúa with children', es: 'Sosúa con niños' },
  answer: {
    en: 'Sosúa is the easiest town on this coast with small children, because its bay is sheltered and the water is shallow near the sand. Go to Playa Sosúa on a weekday morning. When they get bored, there is a water park, Laguna SOV, 3 km away, and boats through the mangroves in Río San Juan. The waterfalls of Damajagua are for children of 12 or older.',
    es: 'Sosúa es el pueblo más fácil de esta costa con niños pequeños, porque la bahía es protegida y el agua es baja cerca de la arena. Ve a Playa Sosúa una mañana entre semana. Cuando se aburran, hay un parque acuático, Laguna SOV, a 3 km, y botes entre manglares en Río San Juan. A los charcos de Damajagua se puede ir a partir de los 12 años.',
  },
  sections: [
    {
      id: 'in-the-bay',
      heading: { en: 'A morning in the bay', es: 'Una mañana en la bahía' },
      body: [
        { p: {
          en: '[Playa Sosúa](page:activities#playa-sosua) has what you need with children: flat water, shade for rent, food behind the sand, restrooms and a small park. Sit toward the east end, which is quieter. From Monday to Friday there is room; on Sundays there is hardly any.',
          es: '[Playa Sosúa](page:activities#playa-sosua) tiene lo que hace falta con niños: agua quieta, sombra de alquiler, comida detrás de la arena, baños y un parque pequeño. Siéntate hacia el extremo este, que es más tranquilo. De lunes a viernes hay sitio; los domingos, casi nada.',
        } },
        { p: {
          en: 'If they already swim, bring masks. By the rocks they will see their first fish without a boat. Older children and teenagers can go farther with [what we tell about the reefs](post:reefs). Playa Alicia is pretty, but it has a long staircase and no services, so leave it for the sunset.',
          es: 'Si ya nadan, trae máscaras. Junto a las rocas verán sus primeros peces sin subirse a un barco. Los mayores y los adolescentes pueden ir más lejos con [lo que contamos de los arrecifes](post:reefs). Playa Alicia es bonita, pero tiene una escalera larga y ningún servicio, así que déjala para el atardecer.',
        } },
      ],
    },
    {
      id: 'more-plans',
      heading: { en: 'When they are tired of sand', es: 'Cuando se cansan de la arena' },
      body: [
        { list: [
          { en: '**Laguna SOV.** Pools, slides, inflatables and a children’s area, in Sosúa Ocean Village. It opens every day from 10 AM to 6 PM.', es: '**Laguna SOV.** Piscinas, toboganes, inflables y zona infantil, en Sosúa Ocean Village. Abre todos los días de 10 AM a 6 PM.' },
          { en: '**A meal with a play area.** One of the [restaurants in this guide](page:eat#nlb), just east of the center, has a corner where they play while you finish eating.', es: '**Comer con zona de juegos.** Uno de los [restaurantes de esta guía](page:eat#nlb), un poco al este del centro, tiene un rincón donde juegan mientras terminas de comer.' },
          { en: '**The kites of Cabarete.** Twenty minutes by car. In the afternoon the sky fills with colors, and it costs nothing to look.', es: '**Las cometas de Cabarete.** Veinte minutos en carro. Por la tarde el cielo se llena de colores, y mirar no cuesta nada.' },
        ] },
      ],
    },
    {
      id: 'trips-by-age',
      heading: { en: 'Day trips, by age', es: 'Excursiones, según la edad' },
      body: [
        { table: {
          caption: { en: 'Which trip for which age', es: 'Qué excursión para qué edad' },
          head: [{ en: 'Trip', es: 'Excursión' }, { en: 'Age', es: 'Edad' }, { en: 'Why', es: 'Por qué' }],
          rows: [
            [{ en: '[Boat in Laguna Gri-Gri](page:activities#rio-san-juan)', es: '[Bote en la Laguna Gri-Gri](page:activities#rio-san-juan)' }, { en: 'Any', es: 'Cualquiera' }, { en: 'Birds, a cave and a shallow beach at the end. It is over an hour by car', es: 'Aves, una cueva y una playa de agua baja al final. Es más de una hora en carro' }],
            [{ en: '[Puerto Plata](page:activities#puerto-plata)', es: '[Puerto Plata](page:activities#puerto-plata)' }, { en: 'Any', es: 'Cualquiera' }, { en: 'A fort, insects inside amber and a street of umbrellas, in half a day', es: 'Una fortaleza, insectos dentro del ámbar y una calle de sombrillas, en medio día' }],
            [{ en: '[Catamaran](page:excursions#catamaran)', es: '[Catamarán](page:excursions#catamaran)' }, { en: 'Those who like boats', es: 'Los que disfrutan del barco' }, { en: 'Four hours with only your family on board', es: 'Cuatro horas con solo tu familia a bordo' }],
            [{ en: '[Damajagua](post:damajagua)', es: '[Damajagua](post:damajagua)' }, { en: 'From 12', es: 'Desde los 12 años' }, { en: 'Deep water and a walk uphill, with a helmet and a life jacket', es: 'Agua profunda y una subida a pie, con casco y chaleco' }],
          ],
        } },
      ],
    },
    {
      id: 'think-twice',
      heading: { en: 'Better to think twice', es: 'Mejor pensarlo dos veces' },
      body: [
        { list: [
          { en: '**Animal parks.** Ocean World, past Puerto Plata, has dolphin and sea lion shows; Monkey Jungle, inland between Sosúa and Cabarete, has monkeys and a zipline. The animals are captive, so decide it as a family. For the second one, the days and the ages change from one website to another: call first.', es: '**Los parques de animales.** Ocean World, pasando Puerto Plata, tiene espectáculos de delfines y leones marinos; Monkey Jungle, tierra adentro entre Sosúa y Cabarete, tiene monos y una tirolina. Los animales están en cautiverio, así que decídanlo en familia. Del segundo, los días y las edades cambian de una web a otra: llama antes.' },
          { en: '**A motoconcho.** [Drivers rarely have a helmet](page:tips#motorbikes), and for a child never count on it. Take a taxi.', es: '**Un motoconcho.** [Los choferes casi nunca tienen casco](page:tips#motorbikes), y para un niño no cuentes con ello. Toma un taxi.' },
        ] },
        { p: {
          en: 'The sun is strongest between 10 AM and 4 PM, so the beach is better early. If you need a doctor, [these are the nearest](page:services).',
          es: 'El sol pega más entre las 10 AM y las 4 PM, así que la playa es mejor temprano. Si necesitas un médico, [estos son los más cercanos](page:services).',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'laguna-sov-hours',
      question: { en: 'What time does Laguna SOV open?', es: '¿A qué hora abre Laguna SOV?' },
      answer: {
        en: 'From 10 AM to 6 PM, every day, according to its website. It is on the road from Sosúa to Cabarete, about 3 km from the center.',
        es: 'De 10 AM a 6 PM, todos los días, según su web. Está en la carretera de Sosúa a Cabarete, a unos 3 km del centro.',
      },
    },
    {
      id: 'toddlers-in-sosua',
      question: { en: 'Which beach in Sosúa is best for toddlers?', es: '¿Qué playa de Sosúa es mejor para niños pequeños?' },
      answer: {
        en: 'Playa Sosúa, in the morning and on a weekday. The water is calm and shallow near the sand, and there are restrooms, food and shade. Even so, few beaches here have lifeguards, so stay within reach of them.',
        es: 'Playa Sosúa, por la mañana y entre semana. El agua es tranquila y baja cerca de la arena, y hay baños, comida y sombra. Aun así, pocas playas de aquí tienen salvavidas: quédate a un brazo de distancia.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'services', key: 'link.services' }],
  sources: [SRC.exploras, SRC.godrBeach, SRC.lagunaSov, SRC.godrGriGri, SRC.explorasPuertoPlata, SRC.exploras27, SRC.oceanWorld, SRC.monkeyJungle, SRC.osm],
};
