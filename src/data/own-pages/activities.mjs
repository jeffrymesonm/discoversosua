/**
 * activities.mjs — What the page of each activity adds to src/data/activities.mjs (see index.mjs). Those
 * that are one of the excursions are in excursions.mjs, and live music has its page in the menu.
 * What is said of Cabarete comes from the sister guide, and only the ranch's prices are written here,
 * as in its article, because the user asked for them.
 */
import { SRC } from '../blog/sources.mjs';
import { postSources } from '../blog/post-sources.mjs';

const USER = { by: 'user', checked: '2026-12-22' };

/** What the sister guide says of its own town: wind, waves, dance nights and classes. */
const CABARETE = { by: 'internal', note: 'discovercabarete: kitesurf-guide, surfing, merengue-bachata, italian-cooking, dance.mjs', checked: '2026-12-30' };

export const ACTIVITY_PAGES = [
  {
    id: 'activities/playa-sosua',
    slug: { en: 'playa-sosua', es: 'playa-sosua' },
    place: 'Beach',
    title: { en: 'Playa Sosúa: the calm side, chairs and when to go', es: 'Playa Sosúa: el lado tranquilo, las sillas y cuándo ir' },
    description: {
      en: 'Playa Sosúa, the main beach of the town: which end is calmer, where to go in to snorkel, how the chairs work and which days you will find room on the sand.',
      es: 'Playa Sosúa, la playa principal del pueblo: qué lado es más tranquilo, por dónde entrar a hacer snorkel, cómo van las sillas y qué días hay sitio en la arena.',
    },
    know: [
      {
        en: '**Choose your end.** The east one, on the side of El Batey, is calmer. At the west one, below [Los Charamicos](post:neighborhoods), local people get together, with loud music at weekends.',
        es: '**Elige tu lado.** El este, el de El Batey, es más tranquilo. En el oeste, debajo de [Los Charamicos](post:neighborhoods), se reúne la gente del pueblo, con música alta los fines de semana.',
      },
      {
        en: '**Snorkel from the rocks of the east end.** Masks and fins are rented on the beach. The best coral is about 100 meters out, so that part is for people who swim well.',
        es: '**Haz snorkel desde las rocas del lado este.** En la playa se alquilan máscaras y aletas. El mejor coral está a unos 100 metros, así que esa parte es para quien nada bien.',
      },
      {
        en: '**Agree on the chair before you sit down.** Chairs and umbrellas have no posted price. Pay with small bills.',
        es: '**Acuerda el precio de la silla antes de sentarte.** Las sillas y sombrillas no tienen precio a la vista. Paga con billetes pequeños.',
      },
      {
        en: '**Restrooms and food are behind the sand.** The new beachfront opened in April 2026, with dozens of stalls and a small park. Ask for the price of the fish before you order.',
        es: '**Los baños y la comida están detrás de la arena.** El frente nuevo se inauguró en abril de 2026, con decenas de puestos y un parquecito. Pregunta el precio del pescado antes de pedir.',
      },
      {
        en: '**After heavy rain, wait.** The water of the bay stays cloudy for a day or two.',
        es: '**Después de una lluvia fuerte, espera.** El agua de la bahía queda turbia un día o dos.',
      },
      {
        en: '**Take turns to go in.** Things left alone on the sand disappear, and there are few lifeguards. Here is [how to be safe in the sea](page:tips#sea).',
        es: '**Entren al agua por turnos.** Lo que se deja solo en la arena desaparece, y hay pocos salvavidas. Mira [cómo cuidarte en el mar](page:tips#sea).',
      },
    ],
    posts: ['beaches', 'neighborhoods', 'with-kids'],
    sources: postSources('beaches', 'neighborhoods'),
  },
  {
    id: 'activities/playa-alicia',
    slug: { en: 'playa-alicia', es: 'playa-alicia' },
    place: 'Beach',
    title: { en: 'Playa Alicia, Sosúa: sunset, stairs and what to bring', es: 'Playa Alicia, Sosúa: atardecer, escaleras y qué llevar' },
    description: {
      en: 'Playa Alicia, the quiet beach of Sosúa: how to get down to it, what to bring because little is sold there, where to see fish and why it is so young.',
      es: 'Playa Alicia, la playa tranquila de Sosúa: cómo se baja, qué llevar porque allí casi no venden nada, dónde ver peces y por qué es una playa tan joven.',
    },
    know: [
      {
        en: '**You go down a long staircase** from El Batey, and later you have to climb it. It is not the beach for a stroller or for bad knees: [Playa Sosúa](page:activities/playa-sosua) is easier.',
        es: '**Se baja por una escalera larga** desde El Batey, y luego hay que subirla. No es la playa para un cochecito ni para unas rodillas malas: [Playa Sosúa](page:activities/playa-sosua) es más cómoda.',
      },
      {
        en: '**Bring water and something for shade.** There is hardly anything for sale.',
        es: '**Lleva agua y algo para la sombra.** Casi no venden nada.',
      },
      {
        en: '**With a mask, follow the rocks at the edge.** There are small fish close to the shore.',
        es: '**Con una máscara, sigue las rocas de la orilla.** Hay peces pequeños muy cerca.',
      },
      {
        en: '**The sun sets in front of you.** You can see it from the sand or from a table above, at one of the [restaurants on the cliff](page:eat).',
        es: '**El sol se pone enfrente.** Puedes verlo desde la arena o desde una mesa arriba, en uno de los [restaurantes del acantilado](page:eat).',
      },
      {
        en: '**It is a little over twenty years old.** Where there was only a cliff and deep water, the sea began to leave sand around 2002. Its width still changes: in 2017 Hurricane María took much of it away.',
        es: '**Tiene poco más de veinte años.** Donde solo había un acantilado y agua profunda, el mar empezó a dejar arena hacia 2002. Su ancho sigue cambiando: en 2017 el huracán María se llevó buena parte.',
      },
    ],
    posts: ['beaches', 'neighborhoods', 'reefs'],
    sources: postSources('beaches', 'neighborhoods', 'reefs'),
  },
  {
    id: 'activities/snorkel-diving',
    slug: { en: 'snorkeling-and-diving', es: 'snorkel-y-buceo' },
    title: { en: 'Where to snorkel and dive in Sosúa: beach and reef', es: 'Dónde hacer snorkel y bucear en Sosúa: playa y arrecife' },
    description: {
      en: 'Snorkel from the sand or dive by boat in Sosúa: where to go in, how warm the water is, when you see best and how to look after yourself and the coral.',
      es: 'Snorkel desde la arena o buceo en barco en Sosúa: por dónde entrar, cómo está el agua, cuándo se ve mejor y cómo cuidarte y cuidar el coral.',
    },
    know: [
      {
        en: '**From the beach.** At Playa Sosúa go in by the rocks of the east end; the reef is about 100 meters out. At [Playa Alicia](page:activities/playa-alicia) follow the rocks at the edge, which suits people who swim less.',
        es: '**Desde la playa.** En Playa Sosúa entra por las rocas del lado este; el arrecife está a unos 100 metros. En [Playa Alicia](page:activities/playa-alicia) sigue las rocas de la orilla, mejor para quien nada menos.',
      },
      {
        en: '**By boat.** There are close to 20 dive sites, most of them 10 minutes away or less, from shallow reefs for beginners to a wreck at 35 meters.',
        es: '**En barco.** Hay cerca de 20 puntos de buceo, casi todos a 10 minutos o menos, desde arrecifes poco profundos para principiantes hasta un barco hundido a 35 metros.',
      },
      {
        en: '**The water is warm all year,** between 26 and 28 °C (79 to 82 °F).',
        es: '**El agua está cálida todo el año,** entre 26 y 28 °C.',
      },
      {
        en: '**Wear water shoes and don’t stand on the coral.** There are sea urchins in the shallows, and coral takes years to grow back.',
        es: '**Usa zapatos de agua y no te pares en el coral.** Hay erizos donde hay poca profundidad, y el coral tarda años en volver a crecer.',
      },
      {
        en: '**Watch for boats.** They cross the bay all day. Stay near other swimmers.',
        es: '**Cuidado con los barcos.** Cruzan la bahía todo el día. Quédate cerca de otros bañistas.',
      },
      {
        en: '**Don’t dive the day before you fly.** Leave at least 18 hours between the last dive and the plane.',
        es: '**No bucees el día antes de volar.** Deja al menos 18 horas entre la última inmersión y el avión.',
      },
      {
        en: '**You have never dived?** With [Superior Dive](page:activities/scuba-diving) you can try it in one day.',
        es: '**¿Nunca has buceado?** Con [Superior Dive](page:activities/scuba-diving) puedes probar en un día.',
      },
    ],
    posts: ['reefs', 'beaches', 'rainy-days'],
    sources: postSources('reefs'),
  },
  {
    id: 'activities/jewish-museum',
    slug: { en: 'jewish-museum', es: 'museo-judio' },
    place: 'Museum',
    title: { en: 'Jewish Museum of Sosúa: closed, and what you can see', es: 'Museo Judío de Sosúa: está cerrado, y qué se puede ver' },
    description: {
      en: 'The Jewish Museum of Sosúa is closed for now. What it tells, the plan to renovate it and where in town you can still follow the story of the refugees.',
      es: 'El Museo Judío de Sosúa está cerrado por el momento. Qué cuenta, el plan para renovarlo y dónde seguir en el pueblo la historia de los refugiados.',
    },
    know: [
      {
        en: '**We don’t know when it reopens.** The renovation was announced in 2026. When there is a date, it will be on this page.',
        es: '**No sabemos cuándo reabre.** La renovación se anunció en 2026. Cuando haya fecha, estará en esta página.',
      },
      {
        en: '**The synagogue is next door.** It is a small wooden building from the first years of the settlement. In 2023 it held services only on the main holidays.',
        es: '**La sinagoga está al lado.** Es una casita de madera de los primeros años de la colonia. En 2023 solo había servicios en las fiestas principales.',
      },
      {
        en: '**Parque Mirador,** above the ocean, has a large white Star of David in honor of the refugees.',
        es: '**El Parque Mirador,** frente al océano, tiene una gran estrella de David blanca en honor a los refugiados.',
      },
      {
        en: '**Read the street signs.** Dr. Rosen and David Stern were founders of the settlement.',
        es: '**Lee los nombres de las calles.** Dr. Rosen y David Stern fueron fundadores de la colonia.',
      },
      {
        en: '**Los Pilotillos,** the cement posts at the east end of Playa Sosúa, are older still: they belonged to the banana port that closed in 1916.',
        es: '**Los Pilotillos,** los postes de cemento del extremo este de Playa Sosúa, son más antiguos: eran del puerto bananero que cerró en 1916.',
      },
      {
        en: '**What they ate here.** The dairy cooperative of the settlers left the town its [cheese](post:cheese).',
        es: '**Lo que dejaron en la mesa.** De la cooperativa lechera de los colonos viene el [queso de Sosúa](post:cheese).',
      },
    ],
    posts: ['history', 'cheese', 'neighborhoods'],
    sources: postSources('history', 'cheese'),
  },
  {
    id: 'activities/laguna-sov',
    slug: { en: 'laguna-sov-water-park', es: 'laguna-sov-parque-acuatico' },
    place: 'AmusementPark',
    title: { en: 'Laguna SOV, the water park near Sosúa: hours and tips', es: 'Laguna SOV, parque acuático cerca de Sosúa: horario' },
    description: {
      en: 'Laguna SOV, the water park of Sosúa Ocean Village: what there is for children and adults, the opening hours, how to get there and where to check the price.',
      es: 'Laguna SOV, el parque acuático de Sosúa Ocean Village: qué hay para niños y adultos, a qué hora abre, cómo llegar y dónde consultar el precio del pase.',
    },
    know: [
      {
        en: '**Check the price before you go.** You pay for a day pass, and it can change: it is on [the park’s site](https://lagunasov.do/).',
        es: '**Consulta el precio antes de ir.** Se paga un pase de día, y puede cambiar: está en [la web del parque](https://lagunasov.do/).',
      },
      {
        en: '**It is 3 km from the center,** on the road to Cabarete. With children take a [taxi](page:getting-around#taxi), not a motoconcho.',
        es: '**Está a 3 km del centro,** en la carretera a Cabarete. Con niños toma un [taxi](page:getting-around#taxi), no un motoconcho.',
      },
      {
        en: '**A good plan for children under 12,** who are too young for the waterfalls of [Damajagua](page:excursions/damajagua).',
        es: '**Un buen plan para menores de 12 años,** que todavía no pueden ir a los charcos de [Damajagua](page:excursions/damajagua).',
      },
      {
        en: '**Mind the sun between 10 AM and 4 PM,** the strongest hours. Sunscreen, a hat and bottled water.',
        es: '**Cuidado con el sol de 10 AM a 4 PM,** que es el más fuerte. Protector, gorra y agua embotellada.',
      },
    ],
    posts: ['with-kids', 'beaches'],
    sources: postSources('with-kids'),
  },
  {
    id: 'activities/cabarete',
    slug: { en: 'cabarete', es: 'cabarete' },
    title: { en: 'Cabarete from Sosúa: kites, waves and how to get there', es: 'Cabarete desde Sosúa: cometas, olas y cómo llegar' },
    description: {
      en: 'An afternoon in Cabarete from Sosúa: how to get there and back, where to watch the kites, where to swim and surf, and on which nights people go out to dance.',
      es: 'Una tarde en Cabarete desde Sosúa: cómo ir y volver, dónde ver las cometas, dónde bañarse y hacer surf, y qué noches se sale a bailar.',
    },
    know: [
      {
        en: '**Go by guagua, come back by taxi.** It is 14 km along the main road. At night there are few guaguas: [how to move around](page:getting-around).',
        es: '**Ve en guagua y vuelve en taxi.** Son 14 km por la carretera principal. De noche pasan pocas guaguas: mira [cómo moverse](page:getting-around).',
      },
      {
        en: '**The wind rises around midday.** To see the most kites, be at Kite Beach, just west of the town, in the middle of the afternoon. It is steadiest from June to August.',
        es: '**El viento sube hacia el mediodía.** Para ver más cometas, ponte en Kite Beach, justo al oeste del pueblo, a media tarde. Es más constante de junio a agosto.',
      },
      {
        en: '**Surfing is in the morning.** The beach for it is Playa Encuentro, which you pass before you reach Cabarete. It has schools and boards for rent.',
        es: '**El surf es por la mañana.** Se hace en Playa Encuentro, que queda antes de llegar a Cabarete. Hay escuelas y tablas de alquiler.',
      },
      {
        en: '**Swim in the center or to the east,** in front of the restaurants. The western side is for the kites.',
        es: '**Báñate en el centro o hacia el este,** frente a los restaurantes. El lado oeste es de las cometas.',
      },
      {
        en: '**Dance nights are from Tuesday to Friday.** Where, and everything else about the town, is in our other guide, [Discover Cabarete](https://discovercabarete.com/).',
        es: '**Las noches de baile son de martes a viernes.** Dónde, y todo lo demás del pueblo, está en nuestra otra guía, [Discover Cabarete](https://discovercabarete.com/es/).',
      },
    ],
    posts: ['three-days', 'beaches', 'transport'],
    sources: [CABARETE, ...postSources('three-days', 'transport')],
  },
  {
    id: 'activities/rio-san-juan',
    slug: { en: 'laguna-gri-gri-rio-san-juan', es: 'laguna-gri-gri-rio-san-juan' },
    place: 'TouristAttraction',
    title: { en: 'Laguna Gri-Gri from Sosúa: the boat and Playa Caletón', es: 'Laguna Gri-Gri desde Sosúa: el bote y Playa Caletón' },
    description: {
      en: 'The boat through the mangroves of Laguna Gri-Gri, in Río San Juan: how far it is from Sosúa, what you see on the way, the beach at the end and what to ask.',
      es: 'El bote por los manglares de la Laguna Gri-Gri, en Río San Juan: a qué distancia está de Sosúa, qué se ve, la playa del final y qué preguntar antes de subir.',
    },
    know: [
      {
        en: '**Agree on everything before you get in:** the price of the boat, how long it takes and whether it waits while you swim.',
        es: '**Acuérdalo todo antes de subir:** el precio del bote, cuánto dura y si espera mientras te bañas.',
      },
      {
        en: '**The boat ends at Playa Caletón,** a small cove of fine sand. The water is shallow and sheltered, good for children of any age.',
        es: '**El bote termina en Playa Caletón,** una cala pequeña de arena fina. El agua es baja y protegida, buena para niños de cualquier edad.',
      },
      {
        en: '**For the birds, go late.** More of them come back to the mangroves toward sunset.',
        es: '**Por las aves, ve tarde.** Hacia el atardecer vuelven más a los manglares.',
      },
      {
        en: '**Make a day of it.** [Playa Grande](page:activities/laguna-dudu-playa-grande) is only about 10 km farther on, with two kilometers of sand and seafood stalls.',
        es: '**Aprovecha el día.** [Playa Grande](page:activities/laguna-dudu-playa-grande) queda solo unos 10 km más adelante, con dos kilómetros de arena y casetas de mariscos.',
      },
      {
        en: '**A car makes it easier.** It is 64 km along the coast road. If you go by guagua, leave early, because few run after dark.',
        es: '**Con carro es más fácil.** Son 64 km por la carretera de la costa. Si vas en guagua, sal temprano, porque de noche pasan pocas.',
      },
    ],
    posts: ['beaches', 'with-kids', 'samana'],
    sources: postSources('beaches', 'with-kids', 'three-days'),
  },
  {
    id: 'activities/scuba-diving',
    slug: { en: 'scuba-diving-superior-dive', es: 'buceo-superior-dive' },
    title: { en: 'Scuba diving in Sosúa with Superior Dive: how to book', es: 'Buceo en Sosúa con Superior Dive: opciones y reserva' },
    description: {
      en: 'Dive in Sosúa with Superior Dive: a first dive in one day, the Open Water course or outings for certified divers. What each one takes and how to book it.',
      es: 'Bucea en Sosúa con Superior Dive: una primera inmersión en un día, el curso Open Water o salidas para quien ya tiene certificación. Cuánto dura y cómo reservar.',
    },
    know: [
      {
        en: '**Your first dive takes a morning,** from about 9 AM to 2 PM: a lesson on land, practice in shallow water and a dive to 9 meters (30 ft) at most. You need to swim and be in good health. It gives you no card.',
        es: '**La primera inmersión toma una mañana,** más o menos de 9 AM a 2 PM: una clase en tierra, práctica en agua poco profunda y una inmersión a 9 metros como máximo. Hay que saber nadar y tener buena salud. No da certificación.',
      },
      {
        en: '**The Open Water course takes at least 3 or 4 days** in the water, which don’t have to be in a row. You study the theory online, so you can finish it before the trip.',
        es: '**El curso Open Water toma al menos 3 o 4 días** en el agua, que no tienen que ser seguidos. La teoría se estudia en internet, así que puedes terminarla antes del viaje.',
      },
      {
        en: '**If you are certified,** bring your card. You meet at 9 AM, Monday to Saturday, and two dives end at about 1 PM.',
        es: '**Si ya tienes certificación,** trae tu carnet. Se sale a las 9 AM, de lunes a sábado, y dos inmersiones terminan hacia la 1 PM.',
      },
      {
        en: '**Someone in your group doesn’t dive?** There is a glass-bottom boat with snorkeling.',
        es: '**¿Alguien del grupo no bucea?** Hay un barco con fondo de cristal y snorkel.',
      },
      {
        en: '**Say it if you have a medical condition** before you book, because some rule out diving.',
        es: '**Di si tienes algún problema de salud** antes de reservar, porque algunos impiden bucear.',
      },
      {
        en: '**The equipment is included,** and the [price list](https://superiordivesosua.com/pricing-diving-sosua-dominican-republic-cabarete-puerto-plata/) is on their site, in US dollars.',
        es: '**El equipo está incluido,** y la [lista de precios](https://superiordivesosua.com/pricing-diving-sosua-dominican-republic-cabarete-puerto-plata/) está en su web, en dólares.',
      },
      {
        en: '**Leave 18 hours before your flight.** Dive in the first days of the trip.',
        es: '**Deja 18 horas antes de tu vuelo.** Bucea en los primeros días del viaje.',
      },
    ],
    posts: ['reefs'],
    sources: postSources('reefs'),
  },
  {
    id: 'activities/dance-classes',
    slug: { en: 'bachata-salsa-merengue-classes', es: 'clases-de-bachata-salsa-y-merengue' },
    title: { en: 'Bachata, salsa and merengue classes near Sosúa', es: 'Clases de bachata, salsa y merengue cerca de Sosúa' },
    description: {
      en: 'Private bachata, salsa and merengue classes with a Dominican teacher, 15 minutes from Sosúa. Who they are for, how to arrange the day and where to practice.',
      es: 'Clases privadas de bachata, salsa y merengue con un instructor dominicano, a 15 minutos de Sosúa. Para quién son, cómo acordar el día y dónde practicar después.',
    },
    know: [
      {
        en: '**You arrange it with the teacher.** His site has the prices and his WhatsApp. Agree on the day, the time and the meeting point.',
        es: '**Te pones de acuerdo con el instructor.** En su web están los precios y su WhatsApp. Acuerden el día, la hora y el punto de encuentro.',
      },
      {
        en: '**If you don’t know which one to choose, start with merengue:** it has one step for each beat. Bachata counts to four, with three steps and a tap.',
        es: '**Si no sabes cuál elegir, empieza por el merengue:** es un paso en cada golpe. La bachata cuenta hasta cuatro, con tres pasos y un toque.',
      },
      {
        en: '**To practice the same night,** Cabarete has dance nights from Tuesday to Friday. They are in our other guide, [Discover Cabarete](https://discovercabarete.com/dance/).',
        es: '**Para practicar esa misma noche,** en Cabarete hay noches de baile de martes a viernes. Están en nuestra otra guía, [Discover Cabarete](https://discovercabarete.com/es/dance/).',
      },
      {
        en: '**Getting there:** 14 km by guagua or taxi. Late at night, come back by [taxi](page:getting-around#taxi).',
        es: '**Cómo llegar:** 14 km en guagua o en taxi. Si se hace tarde, vuelve en [taxi](page:getting-around#taxi).',
      },
      {
        en: '**Keep it for a rainy day,** when the beach and the boats are not an option.',
        es: '**Guárdala para un día de lluvia,** cuando no toca ni playa ni barco.',
      },
    ],
    posts: ['rainy-days', 'three-days'],
    sources: [{ by: 'user', checked: '2026-12-23' }, CABARETE, ...postSources('rainy-days')],
  },
  {
    id: 'activities/horse-ranch',
    slug: { en: 'horse-ranch-el-contento', es: 'rancho-el-contento' },
    title: { en: 'Rancho El Contento: horse rides with pickup in Sosúa', es: 'Rancho El Contento: a caballo con recogida en Sosúa' },
    description: {
      en: 'Ride at Rancho El Contento from Sosúa: which ride to choose for your level, what the pickup costs, the weight limit and what to know before you write to them.',
      es: 'A caballo en Rancho El Contento desde Sosúa: qué ruta elegir según tu nivel, cuánto cuesta la recogida, el peso máximo y qué saber antes de escribirles.',
    },
    know: [
      {
        en: '**Which ride.** With children, the short one by mountains and river, without galloping. Five of the seven are for any level. The one with the waterfall is only for experienced riders. [All seven, with their prices](post:horse-ranch).',
        es: '**Qué ruta.** Con niños, la corta de montaña y río, sin galope. Cinco de las siete son para cualquier nivel. La de la cascada es solo para quien ya monta bien. [Las siete, con sus precios](post:horse-ranch).',
      },
      {
        en: '**The pickup in Sosúa costs US$20 per person,** if you are two or more. Ask where yours starts: the beach rides leave from another place.',
        es: '**La recogida en Sosúa cuesta US$20 por persona,** si son dos o más. Pregunta de dónde sale la tuya: los paseos por la playa salen de otro sitio.',
      },
      {
        en: '**Bring cash,** in dollars, Dominican pesos or euros. They don’t take cards.',
        es: '**Lleva efectivo,** en dólares, pesos dominicanos o euros. No aceptan tarjetas.',
      },
      {
        en: '**The limit is 105 kg (230 lb) per rider.** Their site gives no minimum age and says nothing of helmets, so ask when you write.',
        es: '**El peso máximo es de 105 kg (230 libras).** Su web no dice la edad mínima ni habla de cascos, así que pregúntalo al escribir.',
      },
      {
        en: '**You can cancel for free up to 24 hours before.** After that they charge half, and in the last two hours the whole price.',
        es: '**Puedes cancelar gratis hasta 24 horas antes.** Después cobran la mitad, y en las últimas dos horas el precio completo.',
      },
      {
        en: '**For something shorter and with everything arranged,** look at the [horseback ride of our excursions](page:excursions/horseback), which picks you up at your hotel.',
        es: '**Si quieres algo más corto y con todo resuelto,** mira la [cabalgata de nuestras excursiones](page:excursions/horseback), que te recoge en el hotel.',
      },
    ],
    posts: ['horse-ranch'],
    sources: postSources('horse-ranch'),
  },
  {
    id: 'activities/dominican-cooking',
    slug: { en: 'dominican-cooking-class', es: 'clase-de-cocina-dominicana' },
    title: { en: 'Dominican cooking class in Sosúa: booking opens soon', es: 'Clase de cocina dominicana en Sosúa: reservas pronto' },
    description: {
      en: 'A hands-on class to cook what Dominicans eat at home. Booking opens soon: meanwhile, where to taste Dominican food in Sosúa and a class you can already take.',
      es: 'Una clase práctica para cocinar lo que los dominicanos comen en casa. Las reservas abren pronto; mientras tanto, dónde probar esa comida en Sosúa y otra clase.',
    },
    know: [
      {
        en: '**To taste the food first,** try sancocho, the stew of meat and root vegetables, at [Copa Cabana](page:eat#copa-cabana). For the late-night version, yaroa, go to [Tony Yaroa](page:eat#tony-yaroa).',
        es: '**Para probar antes la comida,** pide un sancocho, el guiso de carne y víveres, en [Copa Cabana](page:eat#copa-cabana). Para la de madrugada, la yaroa, ve a [Tony Yaroa](page:eat#tony-yaroa).',
      },
      {
        en: '**Something to take home:** [the cheese of Sosúa](post:cheese), which began with the refugees of 1940.',
        es: '**Algo para llevar a casa:** [el queso de Sosúa](post:cheese), que empezó con los refugiados de 1940.',
      },
      {
        en: '**If you don’t want to wait,** in Cabarete there is an [Italian cooking class](https://discovercabarete.com/blog/italian-cooking-class-cabarete/) that already takes bookings: you make the pasta and then eat it with the group.',
        es: '**Si no quieres esperar,** en Cabarete hay una [clase de cocina italiana](https://discovercabarete.com/es/blog/clase-de-cocina-italiana-cabarete/) que ya acepta reservas: haces la pasta y luego te la comes con el grupo.',
      },
    ],
    posts: ['cheese'],
    sources: [USER, CABARETE, ...postSources('cheese')],
  },
  {
    id: 'activities/neighborhood-tour',
    slug: { en: 'neighborhood-tour', es: 'tour-por-el-barrio' },
    title: { en: 'Sosúa neighborhood tour: booking opens soon', es: 'Tour por el barrio en Sosúa: reservas muy pronto' },
    description: {
      en: 'A walk through the Sosúa where people live, away from the hotels. Booking is not open yet: meanwhile, how to see El Batey and Los Charamicos on your own.',
      es: 'Un paseo por la Sosúa donde vive la gente, lejos de los hoteles. Las reservas abren pronto; mientras tanto, cómo ver El Batey y Los Charamicos por tu cuenta.',
    },
    know: [
      {
        en: '**You can already walk from one side to the other.** El Batey and Los Charamicos are at the two ends of Playa Sosúa, some fifteen minutes apart along the sand.',
        es: '**Ya puedes ir a pie de un lado al otro.** El Batey y Los Charamicos están en los dos extremos de Playa Sosúa, a unos quince minutos por la arena.',
      },
      {
        en: '**Go to Los Charamicos by day.** It is a neighborhood of narrow streets, small homes and corner stores. Have something to drink, buy some fruit.',
        es: '**Ve a Los Charamicos de día.** Es un barrio de calles estrechas, casas pequeñas y colmados. Tómate algo, compra fruta.',
      },
      {
        en: '**After dark, keep to the main streets** and come back by [taxi](page:getting-around#taxi).',
        es: '**De noche, quédate en las calles principales** y vuelve en [taxi](page:getting-around#taxi).',
      },
      {
        en: '**Each side has its story.** El Batey was built by the [refugees who arrived in 1940](post:history); Los Charamicos was there before them.',
        es: '**Cada lado tiene su historia.** El Batey lo construyeron los [refugiados que llegaron en 1940](post:history); Los Charamicos ya estaba.',
      },
    ],
    posts: ['neighborhoods', 'history'],
    sources: [USER, ...postSources('neighborhoods', 'history')],
  },
  {
    id: 'activities/laguna-dudu-playa-grande',
    slug: { en: 'laguna-dudu-and-playa-grande', es: 'laguna-dudu-y-playa-grande' },
    place: 'TouristAttraction',
    title: { en: 'Laguna Dudú and Playa Grande from Sosúa: a day trip', es: 'Laguna Dudú y Playa Grande desde Sosúa: qué saber' },
    description: {
      en: 'A day by the coast from Sosúa to Playa Grande and the turquoise pools of Laguna Dudú: distances, what there is at each place and when the sea is dangerous.',
      es: 'Un día por la costa desde Sosúa hasta Playa Grande y las pozas turquesa de la Laguna Dudú: distancias, qué hay en cada sitio y cuándo el mar es peligroso.',
    },
    know: [
      {
        en: '**Playa Grande comes first,** at 74 km, an hour and a quarter by car: two kilometers of golden sand with cliffs, palms and seafood. Laguna Dudú is 18 km farther on.',
        es: '**Primero está Playa Grande,** a 74 km, una hora y cuarto en carro: dos kilómetros de arena dorada con acantilados, palmas y mariscos. La Laguna Dudú queda 18 km más adelante.',
      },
      {
        en: '**In winter be careful with the sea.** At Playa Grande the undertow is strong, so stay close to the shore. The lagoon has no waves.',
        es: '**En invierno, cuidado con el mar.** En Playa Grande la resaca es fuerte, así que no te alejes de la orilla. En la laguna no hay olas.',
      },
      {
        en: '**Playa Preciosa, next to Playa Grande, is for looking.** It is wild and almost empty, with a strong current and no services.',
        es: '**Playa Preciosa, al lado de Playa Grande, es para mirarla.** Es salvaje y está casi vacía, con una corriente fuerte y sin servicios.',
      },
      {
        en: '**Ask for the prices at the lagoon.** The kayaks and the zipline may be charged apart from the entrance. Bring cash.',
        es: '**Pregunta los precios en la laguna.** Los kayaks y la tirolina pueden cobrarse aparte de la entrada. Lleva efectivo.',
      },
      {
        en: '**On the way to Samaná?** Both are on the road, and they make a good break: [how to get to Samaná](post:samana).',
        es: '**¿Vas hacia Samaná?** Las dos quedan en el camino y son una buena parada: [cómo llegar a Samaná](post:samana).',
      },
    ],
    posts: ['beaches', 'samana'],
    sources: [USER, { url: 'https://www.godominicanrepublic.com/things-to-do/laguna-dudu', checked: '2026-12-20' }, ...postSources('beaches', 'samana')],
  },
  {
    id: 'activities/whale-watching',
    slug: { en: 'whale-watching-samana', es: 'ballenas-en-samana' },
    title: { en: 'Whale watching from Sosúa: season and distance', es: 'Ver ballenas desde Sosúa: temporada y distancia' },
    description: {
      en: 'Humpback whales from Sosúa: the months they are in Samaná Bay, how far it is, whether it can be done in a day and where to sleep if you go on your own.',
      es: 'Ballenas jorobadas desde Sosúa: en qué meses están en la bahía de Samaná, a qué distancia queda, si se puede ir en un día y dónde dormir si vas por tu cuenta.',
    },
    know: [
      {
        en: '**The season is short:** from January to March. In the other months there are no boats to see whales.',
        es: '**La temporada es corta:** de enero a marzo. En los demás meses no hay barcos para ver ballenas.',
      },
      {
        en: '**The boats leave from Samaná town,** not from Sosúa. It is about 180 km along the coast, some 4 hours by car.',
        es: '**Los barcos salen del pueblo de Samaná,** no de Sosúa. Son unos 180 km por la costa, unas 4 horas en carro.',
      },
      {
        en: '**In one day, only with an organized trip.** On your own it is about eight hours of road there and back, so sleep there at least one night.',
        es: '**En un solo día, únicamente con una excursión organizada.** Por tu cuenta son unas ocho horas de carretera entre ida y vuelta, así que duerme allí al menos una noche.',
      },
      {
        en: '**Without a car** there are two guaguas a day along the coast. The stops and the times are in [how to get to Samaná](post:samana).',
        es: '**Sin carro** hay dos guaguas al día por la costa. Las paradas y las horas están en [cómo llegar a Samaná](post:samana).',
      },
      {
        en: '**Stay a little longer if you can.** In the same bay is the island of Cayo Levantado, and across the hills, the beaches of Las Terrenas.',
        es: '**Quédate un poco más si puedes.** En la misma bahía está el islote de Cayo Levantado y, al otro lado de las lomas, las playas de Las Terrenas.',
      },
    ],
    posts: ['samana', 'reefs'],
    sources: [USER, ...postSources('samana', 'reefs')],
  },
];
