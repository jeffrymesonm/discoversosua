/** beaches.mjs — The two beaches of Sosúa, side by side, and the ones worth a trip by road. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'beaches',
  slug: { en: 'beaches-in-sosua', es: 'playas-de-sosua' },
  published: '2026-12-27',
  photo: 'assets/img/activities/playa-alicia.webp',
  topic: { en: 'Beaches', es: 'Playas' },
  title: { en: 'Beaches in Sosúa: Playa Sosúa, Playa Alicia and more', es: 'Playas de Sosúa: Playa Sosúa, Playa Alicia y otras' },
  description: {
    en: 'Playa Sosúa or Playa Alicia? What each beach has, where to go in the water, when they fill up, and six more beaches on this coast with how far they are.',
    es: '¿Playa Sosúa o Playa Alicia? Qué tiene cada una, por dónde entrar al agua, cuándo se llenan y seis playas más de esta costa, con la distancia a cada una.',
  },
  h1: { en: 'Which beach in Sosúa is yours?', es: '¿Cuál es tu playa en Sosúa?' },
  answer: {
    en: 'Sosúa has two beaches a few minutes apart on foot. Playa Sosúa is the big one: calm, shallow water, food, chairs for rent and a lot of life, above all on Sundays. Playa Alicia is smaller and quieter, with the sunset in front and almost no services. For a long golden beach with waves, go to Playa Grande, 74 km to the east. Playa Dorada, the one with the resorts, is 19 km to the west.',
    es: 'Sosúa tiene dos playas, a pocos minutos a pie una de la otra. Playa Sosúa es la grande: agua tranquila y baja, comida, sillas de alquiler y mucho ambiente, sobre todo los domingos. Playa Alicia es más pequeña y callada, con el atardecer de frente y casi sin servicios. Si quieres una playa larga y con olas, ve a Playa Grande, 74 km al este. Playa Dorada, la de los hoteles, está 19 km al oeste.',
  },
  sections: [
    {
      id: 'playa-sosua',
      heading: { en: 'Playa Sosúa, the one with everything', es: 'Playa Sosúa, la que tiene de todo' },
      body: [
        { p: {
          en: 'A crescent of golden sand about a kilometer long, closed by coral that stops the waves. The water is shallow near the shore and warm all year. Behind the sand are the food stalls, the craft shops and, since April 2026, a new beachfront with restrooms and a small park.',
          es: 'Una media luna de arena dorada de cerca de un kilómetro, cerrada por corales que frenan las olas. El agua es baja cerca de la orilla y tibia todo el año. Detrás de la arena están los puestos de comida, las tiendas de artesanía y, desde abril de 2026, un paseo nuevo con baños y un parque pequeño.',
        } },
        { list: [
          { en: '**The east end,** on the El Batey side, is the calmer one, and the rocks where you [go in to snorkel](post:reefs) are there.', es: '**El extremo este,** del lado de El Batey, es el más tranquilo, y ahí están las rocas por donde se [entra a hacer snorkel](post:reefs).' },
          { en: '**The west end,** below [Los Charamicos](post:neighborhoods), is where local people gather, with loud music at weekends.', es: '**El extremo oeste,** debajo de [Los Charamicos](post:neighborhoods), es donde se junta la gente del pueblo, con la música alta los fines de semana.' },
          { en: '**Chairs and umbrellas** have no posted price. Agree on it before you sit down, and pay with small bills.', es: '**Las sillas y sombrillas** no tienen el precio a la vista. Acuérdalo antes de sentarte y paga con billetes pequeños.' },
          { en: '**The vendors** insist. A “no, gracias” with a smile is enough.', es: '**Los vendedores** insisten. Basta un «no, gracias» con una sonrisa.' },
        ] },
      ],
    },
    {
      id: 'playa-alicia',
      heading: { en: 'Playa Alicia, the quiet one', es: 'Playa Alicia, la tranquila' },
      body: [
        { p: {
          en: 'You go down to it by a long staircase from El Batey. It is so new that people in their thirties remember the cliff without sand: the sea began to build it around 2002. Bring water and something for shade, because there is hardly anything for sale. The rocks at the edge have small fish, and at the end of the day the sun sets in front of you.',
          es: 'Se baja por una escalera larga desde El Batey. Es tan nueva que quien tiene treinta y tantos años recuerda el acantilado sin arena: el mar empezó a formarla hacia 2002. Lleva agua y algo para la sombra, porque casi no venden nada. En las rocas de la orilla hay peces pequeños, y al final del día el sol se pone frente a ti.',
        } },
      ],
    },
    {
      id: 'by-road',
      heading: { en: 'Six more beaches, by road', es: 'Seis playas más, por carretera' },
      body: [
        { table: {
          caption: { en: 'Beaches from Sosúa, from the nearest to the farthest', es: 'Playas desde Sosúa, de la más cercana a la más lejana' },
          head: [{ en: 'Beach', es: 'Playa' }, { en: 'By car', es: 'En carro' }, { en: 'What it is like', es: 'Cómo es' }],
          rows: [
            ['Cabarete', '14 km, 20 min', { en: 'Long and windy in the afternoon, with restaurants on the sand', es: 'Larga, con viento por la tarde y restaurantes sobre la arena' }],
            ['Playa Dorada', '19 km, 25 min', { en: 'Calm and golden. The sand is public; the loungers belong to the hotels', es: 'Tranquila y dorada. La arena es pública; las tumbonas son de los hoteles' }],
            ['Cofresí', '30 km, 40 min', { en: 'Beyond Puerto Plata, with some waves and the sunset in front', es: 'Pasando Puerto Plata, con algo de oleaje y el atardecer de frente' }],
            ['Playa Caletón', '66 km, 1 h 10', { en: 'A small cove of shallow water, near Río San Juan', es: 'Una cala pequeña de agua baja, cerca de Río San Juan' }],
            ['Playa Grande', '74 km, 1 h 15', { en: 'Two kilometers of golden sand, cliffs, palms and seafood', es: 'Dos kilómetros de arena dorada, acantilados, palmeras y mariscos' }],
            ['Playa Preciosa', { en: 'Next to Playa Grande', es: 'Al lado de Playa Grande' }, { en: 'Wild and almost empty, with a strong current and no services', es: 'Salvaje y casi vacía, con corriente fuerte y sin servicios' }],
          ],
        } },
        { p: {
          en: 'Caletón and Playa Grande fit in one day, with [the boat of Laguna Gri-Gri](page:activities#rio-san-juan) in the middle. For Cabarete a [guagua](page:getting-around) is enough.',
          es: 'Caletón y Playa Grande caben en un mismo día, con [el bote de la Laguna Gri-Gri](page:activities#rio-san-juan) en medio. Para Cabarete basta una [guagua](page:getting-around).',
        } },
        { p: {
          en: 'Playa Dorada is also where the [Puerto Plata City Tour](page:excursions#city-tour) ends, with free time on the sand before the ride back to your hotel.',
          es: 'En Playa Dorada termina también el [City Tour por Puerto Plata](page:excursions#city-tour), con tiempo libre en la arena antes de volver a tu hotel.',
        } },
      ],
    },
    {
      id: 'when-to-go',
      heading: { en: 'The best day and the best hour', es: 'El mejor día y la mejor hora' },
      body: [
        { p: {
          en: 'From Monday to Friday, in the morning. On Sundays and holidays Dominican families fill Playa Sosúa: come if you like the noise, not if you want to read. After heavy rain the water of the bay turns cloudy for a day or two. And in winter be careful at Playa Grande, because the undertow is strong. The bay of Sosúa is gentle, but [look before you go in](page:tips#sea).',
          es: 'De lunes a viernes, por la mañana. Los domingos y feriados las familias dominicanas llenan Playa Sosúa: ven si te gusta el ruido, no si quieres leer. Después de una lluvia fuerte el agua de la bahía se enturbia un día o dos. Y en invierno ten cuidado en Playa Grande, porque la resaca es fuerte. La bahía de Sosúa es mansa, pero [mira antes de entrar](page:tips#sea).',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'playa-sosua-or-alicia',
      question: { en: 'Playa Sosúa or Playa Alicia: which is better?', es: '¿Cuál es mejor, Playa Sosúa o Playa Alicia?' },
      answer: {
        en: 'Playa Sosúa if you want food, chairs, shade and shallow water for children. Playa Alicia if you want quiet and the sunset. They are about five minutes apart on foot, so you can use one in the morning and the other in the afternoon.',
        es: 'Playa Sosúa si quieres comida, sillas, sombra y agua baja para los niños. Playa Alicia si quieres tranquilidad y el atardecer. Están a unos cinco minutos a pie, así que puedes ir a una por la mañana y a la otra por la tarde.',
      },
    },
    {
      id: 'swim-in-sosua',
      question: { en: 'Is the sea calm in Sosúa?', es: '¿El mar es tranquilo en Sosúa?' },
      answer: {
        en: 'Yes, for most of the year. The bay is closed by a reef, so few waves reach the beach. Stay away from the lanes of the boats, and after heavy rain wait for the water to clear.',
        es: 'Sí, casi todo el año. Un arrecife cierra la bahía, así que a la playa llegan pocas olas. Aléjate de donde pasan los barcos y, después de una lluvia fuerte, espera a que el agua se aclare.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'eat', key: 'link.eat' }],
  sources: [SRC.exploras, SRC.godrBeach, SRC.drrBeaches, SRC.explorasPuertoPlata, SRC.caleton, SRC.godrGrande, SRC.osm],
};
