/** damajagua.mjs — A day at the 27 waterfalls of Damajagua from Sosúa: what happens, which route, the rules and the rain.
 * Since January 2027 the drought leaves only the route of 7 falls open (the user, 2027-01-01). When the
 * others open, this has to change here and in the texts of activities, excursions and own-pages.
 */
import { SRC } from './sources.mjs';

export const post = {
  id: 'damajagua',
  slug: { en: 'damajagua-waterfalls-from-sosua', es: 'charcos-de-damajagua-desde-sosua' },
  published: '2026-12-27',
  photo: 'assets/img/excursions/damajagua.webp',
  topic: { en: 'Day trips', es: 'Excursiones' },
  title: { en: 'Damajagua waterfalls from Sosúa: what to know first', es: 'Charcos de Damajagua desde Sosúa: lo que debes saber' },
  description: {
    en: 'A day at the waterfalls of Damajagua from Sosúa: which route is open in the drought, from what age, what shoes to wear, how to get there and when it closes.',
    es: 'Un día en los charcos de Damajagua desde Sosúa: qué ruta está abierta con la sequía, desde qué edad, qué zapatos llevar, cómo llegar y cuándo cierra el parque.',
  },
  h1: { en: 'A day at the waterfalls of Damajagua', es: 'Un día en los charcos de Damajagua' },
  answer: {
    en: 'The 27 waterfalls of Damajagua are near Imbert, 57 km from Sosúa, a little over an hour by car. You go up on foot with a guide and come back through the water. Because of the drought you can only do 7 falls now, in 2 to 3 hours. The minimum age is 12, and the last tour leaves at 3 PM. You need closed shoes and to be at ease in deep water, even with the life jacket. After heavy rain the park can close, so call first.',
    es: 'Los 27 Charcos de Damajagua están cerca de Imbert, a 57 km de Sosúa, algo más de una hora en carro. Subes a pie con un guía y vuelves por el agua. Por la sequía, ahora solo se pueden hacer 7 saltos, en 2 o 3 horas. La edad mínima es de 12 años, y el último tour sale a las 3 PM. Hacen falta zapatos cerrados y sentirse a gusto en agua profunda, aunque todos llevan chaleco. Si ha llovido fuerte, llama antes, porque el parque puede cerrar.',
  },
  sections: [
    {
      id: 'the-day',
      heading: { en: 'How the day goes', es: 'Cómo es el día' },
      body: [
        { steps: [
          { en: '**Leave early.** There are fewer people in the canyon. If you drive, be there soon after it opens: some pages say 8:00 and others 8:30. The last tour leaves at 3 PM.', es: '**Sal temprano.** Hay menos gente en el cañón. Si vas en tu carro, llega poco después de que abra: unas páginas dicen 8:00 y otras 8:30. El último tour sale a las 3 PM.' },
          { en: '**Get ready at the visitor center.** You sign a form, leave your things in a locker and get a helmet and a life jacket.', es: '**Prepárate en el centro de visitantes.** Firmas un formulario, dejas tus cosas en un casillero y te dan casco y chaleco.' },
          { en: '**Walk up.** Between 20 minutes and an hour through the forest to do the 7 falls.', es: '**Sube a pie.** Entre 20 minutos y una hora por el bosque para hacer los 7 saltos.' },
          { en: '**Come down through the river.** You swim, slide down the smooth rock and jump if you feel like it. The guide goes ahead and shows you where to land.', es: '**Baja por el río.** Nadas, resbalas por la roca lisa y saltas si te animas. El guía va delante y te enseña dónde caer.' },
          { en: '**Eat afterwards.** There is a restaurant at the entrance, and many tours include lunch.', es: '**Come después.** En la entrada hay un restaurante, y muchas excursiones incluyen el almuerzo.' },
        ] },
      ],
    },
    {
      id: 'which-route',
      heading: { en: 'Which route is open', es: 'Qué ruta está abierta' },
      body: [
        { p: {
          en: 'In January 2027 only the route of 7 falls is open, because of the drought. It is the one most tours do anyway, and it suits a first visit or a family with teenagers.',
          es: 'En enero de 2027 solo está abierta la ruta de 7 saltos, por la sequía. De todos modos, es la que hace la mayoría de las excursiones, y va bien para una primera visita o con adolescentes.',
        } },
        { table: {
          caption: { en: 'The routes and how they are now', es: 'Las rutas y cómo están ahora' },
          head: [{ en: 'Falls', es: 'Saltos' }, { en: 'How long', es: 'Cuánto dura' }, { en: 'Now', es: 'Ahora' }],
          rows: [
            ['7', { en: '2 to 3 hours', es: 'De 2 a 3 horas' }, { en: 'Open', es: 'Abierta' }],
            ['12', { en: 'About 3 hours', es: 'Unas 3 horas' }, { en: 'Closed', es: 'Cerrada' }],
            ['27', { en: 'About 4 hours', es: 'Unas 4 horas' }, { en: 'Closed', es: 'Cerrada' }],
          ],
        } },
        { p: {
          en: 'If you want to do 12 or 27, ask before you book whether they have opened again. They are for people who walk uphill without trouble.',
          es: 'Si quieres hacer 12 o 27, pregunta antes de reservar si ya abrieron. Son para quien sube cuestas sin problema.',
        } },
      ],
    },
    {
      id: 'rules',
      heading: { en: 'The rules of the park', es: 'Las reglas del parque' },
      body: [
        { p: {
          en: 'Damajagua has been a protected natural monument since 2004. The Environment Ministry and the association of local guides run it, and part of the money stays in the community. Nobody goes up without a guide.',
          es: 'Damajagua es monumento natural protegido desde 2004. Lo llevan el Ministerio de Medio Ambiente y la asociación de guías del lugar, y parte del dinero se queda en la comunidad. Nadie sube sin guía.',
        } },
        { list: [
          { en: '**Shoes.** Closed, and that can get wet. With sandals they don’t let you in, but they rent shoes there.', es: '**Zapatos.** Cerrados y que se puedan mojar. Con sandalias no te dejan entrar, pero allí mismo alquilan.' },
          { en: '**Age.** The minimum is 12 years. For the younger ones there are [other plans](post:with-kids).', es: '**Edad.** El mínimo son 12 años. Para los más pequeños hay [otros planes](post:with-kids).' },
          { en: '**Health.** It is not for pregnant women or for people with a bad heart or back.', es: '**Salud.** No es para embarazadas ni para personas con problemas de corazón o de espalda.' },
          { en: '**Hands free.** You can’t carry a bag. For photos, a waterproof phone case.', es: '**Manos libres.** No se puede llevar bolso. Para las fotos, una funda impermeable para el teléfono.' },
          { en: '**Money.** The park publishes no price list. Bring cash for the entrance, the locker and the guide’s tip.', es: '**Dinero.** El parque no publica una lista de precios. Lleva efectivo para la entrada, el casillero y la propina del guía.' },
        ] },
      ],
    },
    {
      id: 'how-to-get-there',
      heading: { en: 'With a tour, by car or by taxi', es: 'Con excursión, en carro o en taxi' },
      body: [
        { p: {
          en: 'With a tour you don’t have to think about anything. [Ours](page:excursions/damajagua) comes to your hotel, includes a buffet lunch and lets you add a zipline. By car, go through Puerto Plata and take the road to Santiago; the turn is at Llanos de Pérez, before Imbert, and it has a sign. A [taxi](page:getting-around#taxi) also works if you agree on the price of the whole trip, with the wait included.',
          es: 'Con una excursión no tienes que pensar en nada. [La nuestra](page:excursions/damajagua) te recoge en el hotel, incluye un almuerzo buffet y deja añadir el zipline. En carro, pasa por Puerto Plata y toma la carretera de Santiago; el desvío está en Llanos de Pérez, antes de Imbert, y tiene letrero. En [taxi](page:getting-around#taxi) también se puede, si acuerdas el precio de todo el viaje con la espera incluida.',
        } },
        { p: {
          en: 'You will be back in the early afternoon if you leave early. On the way there is the old town of [Puerto Plata](page:excursions/city-tour), if you still have energy.',
          es: 'Si sales temprano, estarás de vuelta a primera hora de la tarde. En el camino queda el centro antiguo de [Puerto Plata](page:excursions/city-tour), si te quedan fuerzas.',
        } },
      ],
    },
    {
      id: 'the-river',
      heading: { en: 'If it has rained', es: 'Si ha llovido' },
      body: [
        { p: {
          en: 'When the river is high the guides shorten the route, and in 2024 the park was closed for 21 days because of floods. The risk is higher in [November and December, the months with the most rain](page:tips#season). If it has been raining for a day or two, call before you leave and have another plan ready: here are some [for a rainy day](post:rainy-days).',
          es: 'Cuando el río está alto los guías acortan la ruta, y en 2024 el parque estuvo cerrado 21 días por las crecidas. El riesgo es mayor en [noviembre y diciembre, los meses de más lluvia](page:tips#season). Si lleva un día o dos lloviendo, llama antes de salir y ten otro plan a mano: aquí hay varios [para un día de lluvia](post:rainy-days).',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'damajagua-from-sosua',
      question: { en: 'How long does it take to get to Damajagua from Sosúa?', es: '¿Cuánto se tarda de Sosúa a Damajagua?' },
      answer: {
        en: 'A little over an hour by car: it is 57 km, by way of Puerto Plata and the road to Santiago. The last tour leaves at 3 PM, so don’t set out late.',
        es: 'Algo más de una hora en carro: son 57 km, por Puerto Plata y la carretera de Santiago. El último tour sale a las 3 PM, así que no salgas tarde.',
      },
    },
    {
      id: 'damajagua-children-age',
      question: { en: 'From what age can children go to Damajagua?', es: '¿Desde qué edad pueden ir los niños a Damajagua?' },
      answer: {
        en: 'From 12. Below that age, the boat of Laguna Gri-Gri or the water park near Sosúa are better plans.',
        es: 'Desde los 12 años. Con menos edad, es mejor plan el bote de la Laguna Gri-Gri o el parque acuático cerca de Sosúa.',
      },
    },
    {
      id: 'damajagua-afraid-of-heights',
      question: { en: 'Can I go to Damajagua if I am afraid to jump?', es: '¿Puedo ir a Damajagua si me da miedo saltar?' },
      answer: {
        en: 'Yes. No jump is compulsory, not even the highest ones, of 7 or 8 meters. There is always a slide or a ladder.',
        es: 'Sí. Ningún salto es obligatorio, ni siquiera los más altos, de 7 u 8 metros. Siempre hay un tobogán de roca o una escalera.',
      },
    },
  ],
  pages: ['activities', 'excursions'],
  next: [{ page: 'excursions', key: 'link.excursions' }, { page: 'activities', key: 'link.activities' }],
  sources: [SRC.exploras27, SRC.saltos, SRC.godr27, SRC.osm, { by: 'user', checked: '2027-01-01' }],
};
