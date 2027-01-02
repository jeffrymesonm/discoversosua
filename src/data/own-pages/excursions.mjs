/**
 * excursions.mjs — What the page of each excursion adds to src/data/excursions.mjs (see index.mjs).
 * The stops of the City Tour, the drinks of Punta Rusia, the water on horseback and its minimum age are
 * those of SG Caribbean's list, read 2027-01-01. Its age for Damajagua, 8, is not used: the user's is 12.
 */
import { postSources } from '../blog/post-sources.mjs';

const SG = { by: 'internal', note: 'sgcaribbeantransfertours excursions.html', checked: '2027-01-01' };

export const EXCURSION_PAGES = [
  {
    id: 'excursions/city-tour',
    slug: { en: 'puerto-plata-city-tour', es: 'city-tour-puerto-plata' },
    title: { en: 'Puerto Plata City Tour from Sosúa: stops and prices', es: 'City Tour por Puerto Plata desde Sosúa: paradas y precios' },
    description: {
      en: 'The Puerto Plata City Tour from Sosúa, stop by stop: the fort, the amber, the umbrellas and Playa Dorada. Price by group size, what to bring and how to book.',
      es: 'El City Tour por Puerto Plata desde Sosúa, parada por parada: la fortaleza, el ámbar, las sombrillas y Playa Dorada. Precio por grupo, qué llevar y reserva.',
    },
    know: [
      {
        en: '**The stops.** Puerto Plata is 25 km away, a little over half an hour. You see the Paseo de Doña Blanca, Umbrella Street, the central park, a cigar factory, an amber and larimar factory, the San Felipe fort and, at the end, Playa Dorada.',
        es: '**Las paradas.** Puerto Plata queda a 25 km, algo más de media hora. Se ven el Paseo de Doña Blanca, la calle de las Sombrillas, el parque central, una fábrica de cigarros, una de ámbar y larimar, la Fortaleza San Felipe y, al final, Playa Dorada.',
      },
      {
        en: '**Lunch is on you.** The tour gives you water. Food and other drinks are not included, so bring some cash.',
        es: '**La comida va por tu cuenta.** En el tour te dan agua. El almuerzo y las demás bebidas no están incluidos, así que lleva algo de efectivo.',
      },
      {
        en: '**Wear your swimsuit underneath.** The day ends with free time on the sand, and the sea at Playa Dorada is calm.',
        es: '**Ve con el traje de baño puesto.** El día termina con tiempo libre en la arena, y el mar de Playa Dorada es tranquilo.',
      },
      {
        en: '**The Amber Museum is not on the list of stops.** To see its insects trapped in resin, go on your own: Monday to Friday from 9 AM to 5 PM, Saturday until 3 PM.',
        es: '**El Museo del Ámbar no está entre las paradas.** Para ver sus insectos atrapados en resina, ve por tu cuenta: de lunes a viernes de 9 AM a 5 PM, y el sábado hasta las 3 PM.',
      },
      {
        en: '**Don’t count on the cable car.** It has been closed since June 2024, although many guides still mention it.',
        es: '**No cuentes con el teleférico.** Está cerrado desde junio de 2024, aunque muchas guías todavía lo mencionan.',
      },
      {
        en: '**Choose a dry day.** With rain the beach is no fun, and the museums of the city are better: here is [what to do when it rains](post:rainy-days).',
        es: '**Elige un día seco.** Con lluvia la playa no tiene gracia, y convienen más los museos de la ciudad: mira [qué hacer si llueve](post:rainy-days).',
      },
    ],
    posts: ['rainy-days', 'three-days', 'beaches'],
    sources: [SG, ...postSources('rainy-days', 'beaches')],
  },
  {
    id: 'excursions/punta-rusia',
    slug: { en: 'punta-rusia-cayo-arena', es: 'punta-rusia-cayo-arena' },
    title: { en: 'Cayo Arena and Punta Rusia from Sosúa: trip and prices', es: 'Cayo Arena y Punta Rusia desde Sosúa: excursión y precios' },
    description: {
      en: 'A full day from Sosúa to Cayo Arena, the sandbar off Punta Rusia: what the trip includes, the price by group size, what to put in your bag and how to book it.',
      es: 'Un día completo desde Sosúa hasta Cayo Arena, el banco de arena frente a Punta Rusia: qué incluye, el precio según el grupo, qué llevar y cómo reservar.',
    },
    know: [
      {
        en: '**One place, several names.** Cayo Arena is also sold as Cayo Paraíso or Paradise Island. It is the same sandbar.',
        es: '**Un sitio con varios nombres.** Cayo Arena también se vende como Cayo Paraíso o Paradise Island. Es el mismo banco de arena.',
      },
      {
        en: '**You need to be four.** That is the smallest group. From five people on, each one pays less, and from eleven, less again.',
        es: '**Hacen falta cuatro personas.** Es el grupo mínimo. A partir de cinco, cada una paga menos, y a partir de once, menos todavía.',
      },
      {
        en: '**Lunch and drinks are paid for.** A Dominican buffet, with water, soft drinks and beer.',
        es: '**La comida y la bebida están pagadas.** Un buffet dominicano, con agua, refrescos y cerveza.',
      },
      {
        en: '**Ask about the mask when you book.** If you have your own, bring it: it fits better than a borrowed one.',
        es: '**Pregunta por la máscara al reservar.** Si tienes la tuya, llévala: ajusta mejor que una prestada.',
      },
      {
        en: '**In your bag:** swimwear, a towel, sunscreen, a T-shirt for the sun and dry clothes for the road back.',
        es: '**En la mochila:** traje de baño, toalla, protector solar, una camiseta para el sol y ropa seca para la vuelta.',
      },
      {
        en: '**Don’t touch the coral or stand on it.** It breaks easily and takes years to grow back.',
        es: '**No toques el coral ni te pares en él.** Se rompe con facilidad y tarda años en volver a crecer.',
      },
    ],
    posts: ['three-days', 'reefs'],
    sources: [SG, { url: 'https://www.godominicanrepublic.com/things-to-do/cayo-arena', checked: '2026-12-27' }, ...postSources('reefs')],
  },
  {
    id: 'excursions/damajagua',
    slug: { en: 'damajagua-waterfalls', es: 'charcos-de-damajagua' },
    title: { en: 'Damajagua Waterfalls tour from Sosúa: prices and rules', es: 'Excursión a los Charcos de Damajagua desde Sosúa: precios' },
    description: {
      en: 'The excursion from Sosúa to the Damajagua waterfalls: price with and without zipline, the minimum age, what to wear in the river and when rain can cancel it.',
      es: 'La excursión desde Sosúa a los Charcos de Damajagua: precio con y sin zipline, edad mínima, qué ponerse para el río y cuándo la lluvia puede cancelarla.',
    },
    know: [
      {
        en: '**Count on 2 to 3 hours in the canyon.** That is what the route of 7 falls takes, and the park is in Imbert, a little over an hour away. If you want to do 12 or 27, ask before you book whether those routes have opened again.',
        es: '**Calcula de 2 a 3 horas en el cañón.** Es lo que toma la ruta de 7 saltos, y el parque está en Imbert, a algo más de una hora. Si quieres hacer 12 o 27, pregunta antes de reservar si esas rutas ya abrieron.',
      },
      {
        en: '**Closed shoes that can get wet.** With sandals they don’t let you in. If you have none, they rent them at the entrance.',
        es: '**Zapatos cerrados que se puedan mojar.** Con sandalias no dejan entrar. Si no tienes, en la entrada los alquilan.',
      },
      {
        en: '**You can go without jumping.** At every fall there is a slide or a ladder. Helmet and life jacket are for everyone, but the water is deep, so you have to be at ease in it.',
        es: '**Puedes ir sin saltar.** En cada salto hay un tobogán o una escalera. El casco y el chaleco son para todos, pero el agua es profunda y tienes que sentirte a gusto en ella.',
      },
      {
        en: '**Who should stay out.** Pregnant women, people with a bad heart or back and children under 12.',
        es: '**Quién no debe ir.** Embarazadas, personas con problemas del corazón o de la espalda y menores de 12 años.',
      },
      {
        en: '**Nothing in your hands.** You can’t carry a bag. Take a waterproof case for the phone, and cash for the locker and the guide’s tip.',
        es: '**Con las manos vacías.** No se puede llevar mochila. Trae una funda impermeable para el teléfono, y efectivo para el casillero y la propina del guía.',
      },
      {
        en: '**The river decides.** After heavy rain the park shortens the routes or closes. If you come in November or December, don’t leave it for your last day.',
        es: '**Manda el río.** Después de lluvias fuertes el parque acorta las rutas o cierra. Si vienes en noviembre o diciembre, no la dejes para el último día.',
      },
    ],
    posts: ['damajagua', 'rainy-days', 'with-kids'],
    sources: postSources('damajagua', 'rainy-days'),
  },
  {
    id: 'excursions/horseback',
    slug: { en: 'horseback-riding', es: 'cabalgata' },
    title: { en: 'Beach horseback riding from Sosúa: prices and pickup', es: 'Cabalgata por la playa desde Sosúa: precios y recogida' },
    description: {
      en: 'An hour and a half on horseback by countryside and beach, with pickup at your hotel in Sosúa. Price by group size, from what age, what to wear and how to book.',
      es: 'Hora y media a caballo por el campo y la playa, con recogida en tu hotel de Sosúa. Precio según el grupo, desde qué edad, qué ropa llevar y cómo reservar.',
    },
    know: [
      {
        en: '**From 7 years old.** That is the minimum age. If you travel with children, give their ages when you book.',
        es: '**Desde los 7 años.** Es la edad mínima. Si vienes con niños, di sus edades al reservar.',
      },
      {
        en: '**You will get wet.** The ride ends with the horses in the sea. Wear your swimsuit underneath and take dry clothes for afterwards.',
        es: '**Te vas a mojar.** El paseo termina con los caballos dentro del mar. Ponte el traje de baño debajo y lleva ropa seca para después.',
      },
      {
        en: '**You ride with other visitors.** If you have never been on a horse, say so at the start, before they give you one.',
        es: '**Vas con otros visitantes.** Si nunca has montado, dilo al principio, antes de que te asignen el caballo.',
      },
      {
        en: '**Eat before you go.** The price covers the transport and water on the way, not a meal.',
        es: '**Come antes de salir.** El precio cubre el transporte y el agua del camino, no una comida.',
      },
      {
        en: '**Do you want more than an hour and a half?** [Rancho El Contento](page:activities/horse-ranch), beyond Cabarete, has rides of up to seven hours, by mountains and river too. You book it with them.',
        es: '**¿Quieres más de hora y media?** [Rancho El Contento](page:activities/horse-ranch), después de Cabarete, tiene rutas de hasta siete horas, también por montaña y río. Se reserva con ellos.',
      },
    ],
    posts: ['horse-ranch', 'beaches'],
    sources: [SG, ...postSources('horse-ranch')],
  },
  {
    id: 'excursions/catamaran',
    slug: { en: 'private-catamaran', es: 'catamaran-privado' },
    title: { en: 'Private catamaran in Sosúa: the four boats and prices', es: 'Catamarán privado en Sosúa: los cuatro barcos y precios' },
    description: {
      en: 'Rent a whole catamaran for four hours from Playa Sosúa: the four boats, how many people fit in the price, what each extra one pays and where to book it.',
      es: 'Alquila un catamarán entero por cuatro horas desde Playa Sosúa: los cuatro barcos, cuántas personas entran en el precio, cuánto paga cada extra y la reserva.',
    },
    know: [
      {
        en: '**You pay for the boat, not by the head.** The price covers 15 or 20 people, depending on the boat. Divide it by how many you are and compare.',
        es: '**Pagas el barco, no por cabeza.** El precio cubre a 15 o 20 personas, según el barco. Divídelo entre los que son y compara.',
      },
      {
        en: '**There is no hotel pickup.** You board on the sand of [Playa Sosúa](page:activities/playa-sosua). From El Batey you can walk there.',
        es: '**No hay recogida en el hotel.** Te subes en la arena de [Playa Sosúa](page:activities/playa-sosua). Desde El Batey se llega a pie.',
      },
      {
        en: '**Snorkeling is included.** The bay is closed by a reef, so the water is calm most of the year.',
        es: '**El snorkel está incluido.** La bahía está cerrada por un arrecife, así que el agua es tranquila casi todo el año.',
      },
      {
        en: '**Look at the sky the day before.** After heavy rain the bay stays cloudy for a day or two. That morning, ask whether the boat goes out.',
        es: '**Mira el cielo el día antes.** Después de lluvias fuertes la bahía queda turbia un día o dos. Esa mañana, pregunta si el barco sale.',
      },
      {
        en: '**Each boat has its own page** on the site where you book. Tap its picture above to open it.',
        es: '**Cada barco tiene su página** en la web donde se reserva. Toca su foto, más arriba, para abrirla.',
      },
    ],
    posts: ['reefs', 'beaches', 'three-days'],
    sources: [SG, ...postSources('reefs', 'rainy-days')],
  },
];
