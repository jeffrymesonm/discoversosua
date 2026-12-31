/** rainy-days.mjs — A rainy day in Sosúa: museums and rum in Puerto Plata, plans in town and what to put off. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'rainy-days',
  slug: { en: 'rainy-day-in-sosua', es: 'sosua-con-lluvia' },
  published: '2026-12-27',
  photo: 'assets/img/blog/rainy-days.webp',
  topic: { en: 'Weather', es: 'Clima' },
  title: { en: 'Rainy day in Sosúa: plans that don’t need the sun', es: 'Sosúa con lluvia: planes que no necesitan sol' },
  description: {
    en: 'What to do in Sosúa when it rains: the amber and rum museums of Puerto Plata with their hours, plans in town, what to put off and which months are the wettest.',
    es: 'Qué hacer en Sosúa si llueve: los museos del ámbar y del ron de Puerto Plata con su horario, planes en el pueblo, qué aplazar y qué meses son los de más agua.',
  },
  h1: { en: 'Sosúa in the rain', es: 'Sosúa bajo la lluvia' },
  answer: {
    en: 'If it rains in Sosúa, go to Puerto Plata, 25 km away: the Amber Museum and the rum museum are indoors and fit in one morning. In town you can have a long breakfast, take a dance class in Cabarete or wait for the live music. Put off snorkeling, because the bay turns cloudy, and Damajagua, because the river rises. The rain is most likely in November and December.',
    es: 'Si llueve en Sosúa, ve a Puerto Plata, a 25 km: el Museo del Ámbar y el del ron están bajo techo y caben en una mañana. En el pueblo puedes desayunar con calma, tomar una clase de baile en Cabarete o esperar a la música en vivo. Aplaza el snorkel, porque la bahía se enturbia, y Damajagua, porque el río crece. Lo más probable es que llueva en noviembre y diciembre.',
  },
  sections: [
    {
      id: 'museums',
      heading: { en: 'A morning of museums in Puerto Plata', es: 'Una mañana de museos en Puerto Plata' },
      body: [
        { p: {
          en: 'It is a little over half an hour by car, or [by guagua](page:getting-around) without changing. In the old town you can walk from one museum to the next.',
          es: 'Está a algo más de media hora en carro, o [en guagua](page:getting-around) sin cambiar. En el centro antiguo se va a pie de un museo a otro.',
        } },
        { table: {
          caption: { en: 'When each one opens', es: 'Cuándo abre cada uno' },
          head: [{ en: 'Place', es: 'Sitio' }, { en: 'Days and hours', es: 'Días y horas' }, { en: 'What is in it', es: 'Qué tiene' }],
          rows: [
            [{ en: 'Amber Museum', es: 'Museo del Ámbar' }, { en: 'Mon–Fri 9 AM–5 PM, Sat 9 AM–3 PM. Sundays vary', es: 'Lun–vie de 9 AM a 5 PM, sáb de 9 AM a 3 PM. El domingo varía' }, { en: 'Resin millions of years old with insects and a lizard inside', es: 'Resina de millones de años con insectos y una lagartija dentro' }],
            [{ en: 'Rum Legacy Museum', es: 'Rum Legacy Museum' }, { en: '8 AM–5 PM', es: 'De 8 AM a 5 PM' }, { en: 'An audio guide in English or Spanish, and a glass of rum at the end', es: 'Audioguía en español o inglés, y una copa de ron al final' }],
            [{ en: 'San Felipe fort', es: 'Fortaleza San Felipe' }, { en: 'Usually Tue–Sun 9 AM–5 PM', es: 'Normalmente mar–dom de 9 AM a 5 PM' }, { en: 'A fort of the sixteenth century, partly in the open', es: 'Un fuerte del siglo XVI, en parte al aire libre' }],
          ],
        } },
        { p: {
          en: 'Two places not to count on. The cable car, which you will see in many guides, has been closed since June 2024. And the [Jewish Museum of Sosúa](page:activities#jewish-museum) is closed for now.',
          es: 'No cuentes con dos sitios. El teleférico, que sale en muchas guías, está cerrado desde junio de 2024. Y el [Museo Judío de Sosúa](page:activities#jewish-museum) está cerrado por el momento.',
        } },
      ],
    },
    {
      id: 'in-sosua',
      heading: { en: 'If you prefer to stay', es: 'Si prefieres quedarte' },
      body: [
        { list: [
          { en: '**A slow breakfast.** On Pedro Clisante street there is an Italian bakery with pastries and coffee, one of the [places to eat](page:eat) in this guide.', es: '**Un desayuno sin prisa.** En la calle Pedro Clisante hay una pastelería italiana con dulces y café, uno de los [sitios para comer](page:eat) de esta guía.' },
          { en: '**A dance class.** The [private classes](page:activities#dance-classes) are in Cabarete, 15 minutes away. You leave knowing the basic step of bachata.', es: '**Una clase de baile.** Las [clases privadas](page:activities#dance-classes) son en Cabarete, a 15 minutos. Es un buen día para aprender el paso básico de la bachata.' },
          { en: '**The gym.** There are several in town, and [here they are](page:services).', es: '**El gimnasio.** En el pueblo hay varios, y [aquí los tienes](page:services).' },
          { en: '**Live music.** Wednesdays, Fridays and Saturdays. See [who plays and where](page:live-music), and ask if the place has a roof.', es: '**Música en vivo.** Miércoles, viernes y sábados. Mira [dónde tocan](page:live-music) y pregunta si el sitio tiene techo.' },
          { en: '**A good story.** How a group of Jewish refugees ended up [making cheese in the Caribbean](post:history).', es: '**Una buena historia.** Cómo un grupo de refugiados judíos acabó [haciendo queso en el Caribe](post:history).' },
        ] },
      ],
    },
    {
      id: 'put-off',
      heading: { en: 'What to put off', es: 'Qué aplazar' },
      body: [
        { p: {
          en: '**Snorkeling and diving:** after heavy rain the bay can take a day or two to clear. **[Damajagua](post:damajagua):** when the river rises the park shortens the routes or closes. **Motoconchos:** on a wet road they are a bad idea, so take a taxi. And if you have a boat booked, call in the morning to ask whether it goes out.',
          es: '**El snorkel y el buceo:** después de una lluvia fuerte la bahía puede tardar un día o dos en aclararse. **[Damajagua](post:damajagua):** cuando el río crece, el parque acorta las rutas o cierra. **Los motoconchos:** con la carretera mojada son mala idea, así que toma un taxi. Y si tienes un barco reservado, llama por la mañana para saber si sale.',
        } },
      ],
    },
    {
      id: 'months',
      heading: { en: 'The months with the most rain', es: 'Los meses de más lluvia' },
      body: [
        { p: {
          en: 'On the north coast it [rains most in November and December and least from June to September](page:tips#season). If you come at the end of the year, don’t leave [the excursion](page:excursions) you want most for the last day: with one day of margin you can change it.',
          es: 'En la costa norte [llueve más en noviembre y diciembre, y menos de junio a septiembre](page:tips#season). Si vienes a fin de año, no dejes [la excursión](page:excursions) que más te interesa para el último día: con un día de margen la puedes cambiar.',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'when-does-it-rain',
      question: { en: 'When does it rain most in Sosúa?', es: '¿Cuándo llueve más en Sosúa?' },
      answer: {
        en: 'In November and December. The months with the least rain are June to September, and that is also when divers see best under water.',
        es: 'En noviembre y diciembre. Los meses de menos lluvia son de junio a septiembre, y también es cuando mejor se ve bajo el agua.',
      },
    },
    {
      id: 'snorkel-after-rain',
      question: { en: 'Can you snorkel in Sosúa after rain?', es: '¿Se puede hacer snorkel en Sosúa después de llover?' },
      answer: {
        en: 'After a light shower, yes. After heavy rain, wait a day or two, because the water of the bay carries mud and you see very little.',
        es: 'Después de una llovizna, sí. Después de una lluvia fuerte, espera un día o dos, porque el agua de la bahía baja turbia y se ve muy poco.',
      },
    },
  ],
  pages: ['activities', 'tips'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'live-music', key: 'link.music' }],
  sources: [SRC.amberMuseum, SRC.explorasPuertoPlata, SRC.diarioLibre, SRC.explorasCableCar, SRC.adsSosua, SRC.exploras, SRC.exploras27, SRC.music, SRC.osm],
};
