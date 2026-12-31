/**
 * horse-ranch.mjs — Horseback riding with Rancho El Contento, seen from Sosúa (the user asked for it on
 * 2026-12-30, with the ranch's own information): the rides with their prices, the pickup and how to book.
 * Everything comes from the ranch's site, which is in German. When a price changes there, it changes in
 * the table below, in the first question and on the card of activities.mjs; the tests compare them.
 */
import { SRC } from './sources.mjs';

const RANCH = 'https://www.ranchoelcontento.com/kontakt/';

export const post = {
  id: 'horse-ranch',
  slug: { en: 'horseback-riding-near-sosua', es: 'montar-a-caballo-cerca-de-sosua' },
  published: '2026-12-30',
  photo: 'assets/img/blog/horse-ranch.webp',
  topic: { en: 'On horseback', es: 'A caballo' },
  title: { en: 'Horseback riding near Sosúa: Rancho El Contento', es: 'Montar a caballo cerca de Sosúa: Rancho El Contento' },
  description: {
    en: 'Seven horseback rides near Sosúa with Rancho El Contento, by beach, river and mountains: what each one costs, how long it takes, the pickup and how to book.',
    es: 'Siete rutas a caballo cerca de Sosúa con Rancho El Contento, por playa, río y montaña: cuánto cuesta cada una, cuánto dura, la recogida y cómo reservar.',
  },
  h1: { en: 'A day with the horses of Rancho El Contento', es: 'Un día con los caballos de Rancho El Contento' },
  answer: {
    en: 'The ranch is in Veragua, some 15 minutes beyond Cabarete, and picks people up in Sosúa for US$20 each, from two people. You can ride for an hour on the beach or spend the whole day between mountains, river and waterfall. The rides cost from US$50 to US$169 per person, and most of them are open to beginners. Write at least the day before and pay in cash.',
    es: 'El rancho está en Veragua, unos 15 minutos después de Cabarete, y recoge en Sosúa por US$20 por persona, a partir de dos. Puedes montar una hora por la playa o pasar el día entero entre montañas, río y cascada. Las rutas cuestan de US$50 a US$169 por persona, y la mayoría admite principiantes. Escribe como mínimo el día antes y paga en efectivo.',
  },
  sections: [
    {
      id: 'choose-a-ride',
      heading: { en: 'Choose your ride', es: 'Elige tu ruta' },
      body: [
        { p: {
          en: 'There are two landscapes. The mountain rides go through green hills and country villages down to a river, with time to swim. The beach rides cross the villages to a wild, lonely sandy beach. The last one on the list has it all.',
          es: 'Hay dos paisajes. Las rutas de montaña pasan por lomas verdes y pueblos de campo hasta un río, con tiempo para bañarse. Las de playa cruzan los pueblos hasta una playa de arena, solitaria y salvaje. La última de la lista lo tiene todo.',
        } },
        { table: {
          caption: { en: 'What the ranch charges per person in a group, without the pickup (December 2026)', es: 'Lo que cobra el rancho por persona en grupo, sin la recogida (diciembre de 2026)' },
          head: [{ en: 'Ride', es: 'Ruta' }, { en: 'How long', es: 'Cuánto dura' }, { en: 'Price', es: 'Precio' }, { en: 'Level', es: 'Nivel' }],
          rows: [
            [{ en: 'Beach, short', es: 'Playa, corta' }, { en: '1 to 1.5 hours', es: 'De 1 a 1.5 horas' }, 'US$50', { en: 'Any', es: 'Cualquiera' }],
            [{ en: 'Mountains and river, short', es: 'Montaña y río, corta' }, { en: '2 hours', es: '2 horas' }, 'US$50', { en: 'Any; without galloping, for families', es: 'Cualquiera; sin galope, para familias' }],
            [{ en: 'Mountains and river, half a day', es: 'Montaña y río, medio día' }, { en: '3 to 3.5 hours', es: 'De 3 a 3.5 horas' }, 'US$65', { en: 'Any', es: 'Cualquiera' }],
            [{ en: 'Villages and beach, half a day', es: 'Pueblos y playa, medio día' }, { en: '2.5 to 3 hours', es: 'De 2.5 a 3 horas' }, 'US$69', { en: 'Any', es: 'Cualquiera' }],
            [{ en: 'Mountains and river, all day', es: 'Montaña y río, todo el día' }, { en: '5 to 6 hours', es: 'De 5 a 6 horas' }, 'US$110', { en: 'You can trot', es: 'Sabes trotar' }],
            [{ en: 'Villages and beach, with lunch at La Boca', es: 'Pueblos y playa, con almuerzo en La Boca' }, { en: '4 hours, 2 to 2.5 of them riding', es: '4 horas, de 2 a 2.5 a caballo' }, 'US$115', { en: 'Any', es: 'Cualquiera' }],
            [{ en: 'Beach, mountains, river and waterfall', es: 'Playa, montaña, río y cascada' }, { en: '6 to 7 hours', es: 'De 6 a 7 horas' }, 'US$169', { en: 'Experienced riders only', es: 'Solo con buena experiencia' }],
          ],
        } },
        { p: {
          en: 'The river rides include soft drinks, and the all-day ones sandwiches too. At La Boca, where a river meets the sea, lunch is fish or chicken with a soft drink. Ask for the price if you want a private ride, another route or a week of riding with a room.',
          es: 'Las rutas del río incluyen refrescos, y las de todo el día también sándwiches. En La Boca, donde un río llega al mar, el almuerzo es pescado o pollo con un refresco. Pide precio si quieres un paseo privado, otra ruta o una semana a caballo con alojamiento.',
        } },
      ],
    },
    {
      id: 'horses',
      heading: { en: 'The horses, and who looks after them', es: 'Los caballos y quién los cuida' },
      body: [
        { p: {
          en: 'It is a small ranch, a little away from the tourist areas, run by Ute and a small team. Its 29 horses live as a herd on open pasture, and some of them came from a rescue. A horse that is not well stays at home. The one you ride is chosen for your age and experience, so be honest about how much you have ridden. Riders can weigh up to 105 kg (230 lb).',
          es: 'Es un rancho pequeño, algo apartado de la zona turística, que llevan Ute y su equipo. Sus 29 caballos viven en manada, en pasto abierto, y algunos fueron rescatados. El que no está bien se queda en casa. El tuyo lo eligen según tu edad y tu experiencia, así que di con sinceridad cuánto has montado. El peso máximo por persona es de 105 kg (230 libras).',
        } },
      ],
    },
    {
      id: 'from-sosua',
      heading: { en: 'Getting there from Sosúa', es: 'Cómo ir desde Sosúa' },
      body: [
        { list: [
          { en: '**With the ranch:** US$20 per person from Sosúa, if you are two or more. From Perla Marina it is US$15, and from Cabarete US$10 per person.', es: '**Con el rancho:** US$20 por persona desde Sosúa, si son dos o más. Desde Perla Marina son US$15, y desde Cabarete US$10 por persona.' },
          { en: '**On your own:** by car, or by [public transport](post:transport). The ranch explains how to get there.', es: '**Por tu cuenta:** en carro o en [transporte público](post:transport). El rancho te explica cómo llegar.' },
          { en: '**Ask where to meet.** The beach rides leave from a different place, which they call Green Office.', es: '**Pregunta el punto de encuentro.** Las rutas de playa salen de otro lugar, que ellos llaman Green Office.' },
        ] },
      ],
    },
    {
      id: 'before-you-go',
      heading: { en: 'Booking, paying and cancelling', es: 'Reservar, pagar y cancelar' },
      body: [
        { steps: [
          { en: `**Write to them** by WhatsApp or email, both on [the ranch’s contact page](${RANCH}). The page is in German; you can write in English or Spanish.`, es: `**Escríbeles** por WhatsApp o por correo: los dos están en [la página de contacto del rancho](${RANCH}). La página está en alemán, pero puedes escribir en español o en inglés.` },
          { en: '**Give them a day at least.** Someone has to bring the horses in from the pasture. Groups should write earlier.', es: '**Dales al menos un día.** Hay que traer los caballos del pasto. Si son un grupo grande, escribe antes.' },
          { en: '**Ask what they don’t say on the site:** the minimum age, whether there are helmets and what to wear.', es: '**Pregunta lo que la web no dice:** la edad mínima, si hay cascos y qué ropa llevar.' },
          { en: '**Take cash,** in dollars, Dominican pesos or euros. Cards are not accepted.', es: '**Lleva efectivo,** en dólares, pesos dominicanos o euros. No aceptan tarjetas.' },
        ] },
        { p: {
          en: 'Cancelling is free up to 24 hours before. Later than that they charge half, and in the last two hours the whole price.',
          es: 'Cancelar es gratis hasta 24 horas antes. Pasado ese plazo cobran la mitad, y en las dos últimas horas el precio entero.',
        } },
        { p: {
          en: 'If an hour and a half is enough and you want to be picked up at your hotel with everything arranged, look at [the ride on our excursions page](page:excursions#horseback). It is a different one, with its own price list.',
          es: 'Si te basta con hora y media y quieres que te recojan en el hotel con todo organizado, mira [la cabalgata de nuestra página de excursiones](page:excursions#horseback). Es otra distinta, con su propia lista de precios.',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'ranch-from-sosua',
      question: { en: 'What does a ride at Rancho El Contento cost from Sosúa?', es: '¿Cuánto sale montar en Rancho El Contento desde Sosúa?' },
      answer: {
        en: 'The ride costs from US$50 to US$169 per person, and the pickup in Sosúa US$20 more per person, from two people. Half a day in the mountains, for example, comes to US$65 plus the pickup.',
        es: 'La ruta cuesta de US$50 a US$169 por persona, y la recogida en Sosúa US$20 más por persona, a partir de dos. Medio día en la montaña, por ejemplo, sale en US$65 más la recogida.',
      },
    },
    {
      id: 'ranch-no-experience',
      question: { en: 'Can I go if I have never ridden a horse?', es: '¿Puedo ir si nunca he montado a caballo?' },
      answer: {
        en: 'Yes: five of the seven rides are for any level. The gentlest is the short one by mountains and river, with no galloping, which the ranch recommends for families with children. The all-day mountain ride asks that you can trot, and the one with the waterfall is only for experienced riders.',
        es: 'Sí: cinco de las siete rutas son para cualquier nivel. La más suave es la corta de montaña y río, sin galope, que el rancho recomienda a familias con niños. La de montaña de todo el día pide que sepas trotar, y la de la cascada es solo para quien tiene buena experiencia.',
      },
    },
  ],
  pages: ['activities', 'excursions'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'excursions', key: 'link.excursions' }],
  sources: [SRC.ranchPrices, SRC.ranchHalfDay, SRC.ranchFullDay, SRC.ranchAbout, SRC.ranchContact],
};
