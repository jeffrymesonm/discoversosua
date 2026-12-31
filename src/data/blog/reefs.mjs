/**
 * reefs.mjs — Snorkeling from the beach and diving by boat in Sosúa, and where to dive: Superior Dive,
 * the dive center the user chose (2026-12-30). Its card is in src/data/activities.mjs. Its prices are
 * not copied here: the article links to its price list.
 */
import { SRC } from './sources.mjs';

export const post = {
  id: 'reefs',
  slug: { en: 'snorkeling-and-diving-in-sosua', es: 'snorkel-y-buceo-en-sosua' },
  published: '2026-12-22',
  photo: 'assets/img/blog/snorkeling-diving.webp',
  topic: { en: 'The sea', es: 'El mar' },
  title: { en: 'Snorkeling and diving in Sosúa: where to go', es: 'Snorkel y buceo en Sosúa: dónde ir' },
  description: {
    en: 'Where to snorkel in Sosúa without a boat, the dive sites for each level, how to try diving in one day with Superior Dive and how to stay safe.',
    es: 'Dónde hacer snorkel en Sosúa sin barco, los puntos de buceo de cada nivel, cómo probar el buceo en un día con Superior Dive y qué vigilar.',
  },
  h1: { en: 'Snorkeling and diving in Sosúa', es: 'Snorkel y buceo en Sosúa' },
  answer: {
    en: 'You can snorkel in Sosúa without a boat: the reef is about 100 meters from the sand of Playa Sosúa, and there are rocks with small fish at the edge of Playa Alicia. For divers there are close to 20 sites within reach by boat, from shallow reefs for beginners to a wreck at 35 meters, and you can try diving in one day without experience. The water is around 26 to 28 °C (79 to 82 °F).',
    es: 'En Sosúa se puede hacer snorkel sin barco: el arrecife está a unos 100 metros de la arena de Playa Sosúa, y al borde de Playa Alicia hay rocas con peces pequeños. Para los buzos hay cerca de 20 puntos a los que se llega en barco, desde arrecifes poco profundos para principiantes hasta un barco hundido a 35 metros, y puedes probar el buceo en un día sin experiencia. El agua está entre 26 y 28 °C.',
  },
  sections: [
    {
      id: 'from-the-beach',
      heading: { en: 'Snorkeling from the beach', es: 'Snorkel desde la playa' },
      body: [
        { p: {
          en: '**Playa Sosúa.** Walk to the east end, the El Batey side, and go in by the rocks. The best coral is farther out, near the reef, so this is for people who swim well. You can rent a mask and fins on the beach; your own mask will fit better.',
          es: '**Playa Sosúa.** Camina hasta el extremo este, el lado de El Batey, y entra por las rocas. El mejor coral está más afuera, cerca del arrecife, así que es para quien nada bien. En la playa alquilan máscara y aletas; tu propia máscara te quedará mejor.',
        } },
        { p: {
          en: '**Playa Alicia.** Follow the rocks at the edge of the beach. It is quieter, but there are few services: bring water and something for shade.',
          es: '**Playa Alicia.** Sigue las rocas del borde de la playa. Es más tranquila, pero tiene pocos servicios: lleva agua y algo para la sombra.',
        } },
        { p: {
          en: 'If you would rather go out by boat, the [private catamaran](page:excursions#catamaran) leaves from Playa Sosúa and includes snorkeling. It suits a group, because you rent the whole boat.',
          es: 'Si prefieres salir en barco, el [catamarán privado](page:excursions#catamaran) sale de Playa Sosúa e incluye el snorkel. Conviene a un grupo, porque se alquila el barco entero.',
        } },
      ],
    },
    {
      id: 'dive-sites',
      heading: { en: 'Dive sites, by level', es: 'Puntos de buceo, por nivel' },
      body: [
        { p: {
          en: 'The dive centers are in El Batey and their boats leave from the bay. Most sites are 10 minutes away or less. These are some of the best-known sites:',
          es: 'Los centros de buceo están en El Batey y sus barcos salen de la bahía. Casi todos los puntos están a 10 minutos o menos. Estos son algunos de los puntos más conocidos:',
        } },
        { table: {
          caption: { en: 'Some dive sites in Sosúa', es: 'Algunos puntos de buceo de Sosúa' },
          head: [{ en: 'Site', es: 'Punto' }, { en: 'What it is', es: 'Qué es' }, { en: 'For whom', es: 'Para quién' }],
          rows: [
            ['Three Rocks', { en: 'Shallow reef with a coral nursery', es: 'Arrecife poco profundo con un vivero de coral' }, { en: 'Beginners', es: 'Principiantes' }],
            ['Coral Gardens', { en: 'Coral with a small wall at about 15 m (50 ft)', es: 'Coral con una pequeña pared a unos 15 m' }, { en: 'Certified divers', es: 'Buzos certificados' }],
            ['West Wall, La Puntilla', { en: 'Right by the beach, down to 20 m (65 ft): three cannons from an old galleon, moray eels and seahorses', es: 'Al lado de la playa, hasta 20 m: tres cañones de un galeón antiguo, morenas y caballitos de mar' }, { en: 'Certified divers', es: 'Buzos certificados' }],
            ['Airport Wall', { en: 'A wall from about 10 m down to almost 30 m (33 to 98 ft), 10 minutes by boat', es: 'Una pared de unos 10 m hasta casi 30 m, a 10 minutos en barco' }, { en: 'Every certification level', es: 'Todos los niveles de certificación' }],
            ['Mini Wall, Deep Wall', { en: 'Hundreds of sea fans and often turtles, down to 33 m (110 ft)', es: 'Cientos de abanicos de mar y a menudo tortugas, hasta 33 m' }, { en: 'Certified divers; ask about the depth', es: 'Buzos certificados; pregunta por la profundidad' }],
            ['Zingara', { en: 'A sunken ship at about 35 m (115 ft)', es: 'Un barco hundido a unos 35 m' }, { en: 'Advanced divers', es: 'Buzos avanzados' }],
            ['Ray Point', { en: 'A sheer wall down to 40 m (130 ft), where eagle rays sometimes pass', es: 'Una pared vertical hasta 40 m, por donde a veces pasan rayas águila' }, { en: 'Advanced divers', es: 'Buzos avanzados' }],
          ],
        } },
        { p: {
          en: 'On the reef you see parrotfish, yellowtail snappers, garden eels and spider crabs. If you are certified, bring your card.',
          es: 'En el arrecife se ven peces loro, pargos de cola amarilla, anguilas de jardín y cangrejos araña. Si tienes certificación, trae el carnet.',
        } },
      ],
    },
    {
      id: 'superior-dive',
      heading: { en: 'Dive with Superior Dive', es: 'Bucea con Superior Dive' },
      body: [
        { p: {
          en: '**[Superior Dive](https://superiordivesosua.com/)** is a dive center in El Batey, on the left before you reach the parking lot of Playa Sosúa. It takes small groups, and a professional is in the water with you on every dive. It teaches with SDI, whose certifications are accepted all over the world, and welcomes divers from any other agency.',
          es: '**[Superior Dive](https://superiordivesosua.com/)** es un centro de buceo de El Batey, a la izquierda antes de llegar al parqueo de Playa Sosúa. Sale con grupos pequeños, y en cada inmersión hay un profesional contigo en el agua. Da los cursos de SDI, cuyas certificaciones se aceptan en todo el mundo, y recibe a buzos de cualquier otra agencia.',
        } },
        { list: [
          { en: '**Your first dive, in one day.** From about 9 AM to 2 PM: a lesson on land, practice in a pool or by the beach, and a dive on the reef with your instructor, to 9 meters (30 ft) at most. You need no experience, but you have to know how to swim and be in good health. It does not certify you.', es: '**Tu primera inmersión, en un día.** De 9 AM a 2 PM, más o menos: una clase en tierra, práctica en piscina o en la playa, y una inmersión en el arrecife con tu instructor, a 9 metros como máximo. No necesitas experiencia, pero sí saber nadar y tener buena salud. No da certificación.' },
          { en: '**The Open Water course.** You study online, and then it takes at least 3 or 4 days in the water, which do not have to be in a row. With the card you can dive to 18 meters (60 ft) anywhere in the world.', es: '**El curso Open Water.** Estudias por internet y después hacen falta al menos 3 o 4 días de agua, que no tienen que ser seguidos. Con el carnet puedes bucear hasta 18 metros en cualquier parte del mundo.' },
          { en: '**Dives for certified divers.** You meet at 9 AM, Monday to Saturday, and two dives end at about 1 PM. There are night dives and more advanced courses too.', es: '**Inmersiones para buzos certificados.** Te esperan a las 9 AM, de lunes a sábado, y con dos inmersiones terminas sobre la 1 PM. También hay buceo nocturno y cursos más avanzados.' },
          { en: '**A glass-bottom boat with snorkeling,** for whoever comes with you and does not dive.', es: '**Un barco con fondo de cristal y snorkel,** para quien te acompaña y no bucea.' },
        ] },
        { p: {
          en: 'You always have to book ahead: write to them through [the form on their site](https://superiordivesosua.com/scuba-diving-in-sosua-contact-us-at-superior-dive-sosua/). The equipment is included, and [the price list](https://superiordivesosua.com/pricing-diving-sosua-dominican-republic-cabarete-puerto-plata/) is in US dollars. If you are staying in Cabarete, ask about the pickup. This is [the place on Google Maps](https://www.google.com/maps/search/?api=1&query=Superior%20Dive%20Sosua).',
          es: 'Siempre hay que reservar antes: escríbeles por [el formulario de su web](https://superiordivesosua.com/scuba-diving-in-sosua-contact-us-at-superior-dive-sosua/), que está en inglés. El equipo va incluido, y [la lista de precios](https://superiordivesosua.com/pricing-diving-sosua-dominican-republic-cabarete-puerto-plata/) está en dólares. Si te quedas en Cabarete, pregunta por la recogida. Este es [el sitio en Google Maps](https://www.google.com/maps/search/?api=1&query=Superior%20Dive%20Sosua).',
        } },
      ],
    },
    {
      id: 'when',
      heading: { en: 'The best months and the best hour', es: 'Los mejores meses y la mejor hora' },
      body: [
        { p: {
          en: 'Visibility is best from March to September, and it rains least from June to September. Go in the morning, before the beach fills up, and wait a day or two after heavy rain, because the water turns cloudy.',
          es: 'La mejor visibilidad es de marzo a septiembre, y de junio a septiembre es cuando menos llueve. Ve por la mañana, antes de que se llene la playa, y si ha llovido fuerte espera uno o dos días, porque el agua se pone turbia.',
        } },
        { p: {
          en: 'In winter, humpback whales pass along this coast. To see them up close, go to [Samaná Bay](page:activities#whale-watching), where the boats run from January to March.',
          es: 'En invierno pasan ballenas jorobadas por esta costa. Para verlas de cerca hay que ir a la [bahía de Samaná](page:activities#whale-watching), donde los barcos salen de enero a marzo.',
        } },
      ],
    },
    {
      id: 'safety',
      heading: { en: 'Before you get in the water', es: 'Antes de meterte al agua' },
      body: [
        { list: [
          { en: '**Wear water shoes.** There are sea urchins in the shallows.', es: '**Ponte zapatos de agua.** Hay erizos en lo bajito.' },
          { en: '**Watch for boats.** Tour and dive boats cross the bay. Stay near other swimmers and out of their way.', es: '**Cuidado con los barcos.** Los de excursiones y buceo cruzan la bahía. Quédate cerca de otros bañistas y fuera de su paso.' },
          { en: '**Don’t touch the coral or stand on it.** It breaks easily and takes years to grow back.', es: '**No toques el coral ni te pares encima.** Se rompe con facilidad y tarda años en crecer.' },
          { en: '**Tell the dive center about any medical condition before you book.** Some of them rule out diving.', es: '**Cuéntale al centro de buceo cualquier problema de salud antes de reservar.** Con algunos no se puede bucear.' },
          { en: '**Leave 18 hours between your last dive and your flight.** Plan your dives for the first days of the trip.', es: '**Deja 18 horas entre el último buceo y el vuelo.** Bucea en los primeros días del viaje.' },
          { en: '**Don’t leave your things alone on the sand.** Take turns, or carry only what you can lose.', es: '**No dejes tus cosas solas en la arena.** Túrnense, o lleva solo lo que puedas perder.' },
        ] },
      ],
    },
  ],
  faqs: [
    {
      id: 'learn-to-dive',
      question: { en: 'Can beginners dive in Sosúa?', es: '¿Se puede bucear en Sosúa sin experiencia?' },
      answer: {
        en: 'Yes. With Superior Dive, beside Playa Sosúa, you can try it in one day: a lesson on land, practice in shallow water and a dive with your instructor to 9 meters (30 ft) at most. You have to know how to swim and be in good health.',
        es: 'Sí. Con Superior Dive, al lado de Playa Sosúa, puedes probar en un día: una clase en tierra, práctica en agua poco profunda y una inmersión con tu instructor a 9 metros como máximo. Hay que saber nadar y tener buena salud.',
      },
    },
    {
      id: 'open-water-days',
      question: { en: 'How long does it take to get certified to dive in Sosúa?', es: '¿Cuánto se tarda en sacar la certificación de buceo en Sosúa?' },
      answer: {
        en: 'At least 3 or 4 days in the water for the Open Water course at Superior Dive, plus the theory, which you study online and can finish before the trip. The days do not have to be in a row.',
        es: 'Al menos 3 o 4 días de agua para el curso Open Water en Superior Dive, más la teoría, que se estudia por internet y puedes terminar antes del viaje. Los días no tienen que ser seguidos.',
      },
    },
    {
      id: 'water-temperature',
      question: { en: 'How warm is the water in Sosúa?', es: '¿Qué temperatura tiene el agua en Sosúa?' },
      answer: {
        en: 'Between about 26 and 28 °C (79 to 82 °F), warm enough to snorkel all year.',
        es: 'Entre unos 26 y 28 °C, así que se puede hacer snorkel todo el año.',
      },
    },
    {
      id: 'fly-after-diving',
      question: { en: 'How long after diving can I fly?', es: '¿Cuánto hay que esperar para volar después de bucear?' },
      answer: {
        en: 'Leave at least 18 hours between your last dive and your flight, and ask your dive center: it can be longer after several days of diving.',
        es: 'Deja al menos 18 horas entre el último buceo y el vuelo, y pregunta en tu centro de buceo: puede hacer falta más tiempo si buceaste varios días.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'excursions', key: 'link.excursions' }],
  sources: [SRC.superiorDive, SRC.superiorSites, SRC.superiorFirstDive, SRC.superiorCourses, SRC.exploras, SRC.godrWall, SRC.godrBeach, SRC.ssi, SRC.wikivoyageSosua, SRC.drr, { by: 'user', checked: '2026-12-30' }],
};
