/**
 * services.mjs — Where to go in Sosúa when something is needed: emergencies, doctors, pharmacies,
 * supermarkets, banks, laundries and gyms, in the groups the page shows them.
 *
 * Every place was found open on Google Maps on 2026-12-22 (the gyms, on 2026-12-23), and most are
 * in a second source too. Phones and most hours are not copied here: they live on the map each card links to (`map`, see
 * src/maps.mjs). 911 is the only number.
 *
 * `type` and `town` are for the structured data: the schema.org type of a single place, and its town
 * when it is not Sosúa.
 */
import { mapUrl } from '../maps.mjs';

const CHECKED = '2026-12-22';
const GYMS_CHECKED = '2026-12-23';
/** The Google Maps search a card links to, as its source. */
const onMaps = (query, checked = CHECKED) => ({ url: mapUrl(query), checked });

const GODR_TIPS = { url: 'https://www.godominicanrepublic.com/travel/travel-tips', checked: CHECKED };
const PRESIDENCY_911 = { url: 'https://presidencia.gob.do/noticias/presidente-abinader-inaugura-centro-de-operaciones-tecnologicas-del-sistema-9-1-1', checked: CHECKED };
const CANADA = { url: 'https://travel.gc.ca/destinations/dominican-republic', checked: CHECKED };
/** The tourist police itself: it took back the name POLITUR in May 2021 (Police Law 590-16). */
const POLITUR = { url: 'https://politur.gob.do/', checked: CHECKED };
const CMC = { url: 'https://centromedicocabarete.com/', checked: CHECKED };
/** Also says that the public trauma hospital was in the last stage of its works in October 2026. */
const LIVING_INDEX = { url: 'https://drlivingindex.com/north-coast/sosua/', checked: CHECKED };
/** Health care around Sosúa, as the Casa Linda community tells its residents. */
const CASA_LINDA = { url: 'https://buyincasalinda.com/healthcare-safety-on-the-north-coast-of-the-dominican-republic/', checked: CHECKED };
const BOURNIGAL = { url: 'https://centromedicobournigal.com/', checked: CHECKED };
const DR_JEAN = { url: 'https://sosuamd.com/', checked: CHECKED };
const FROMMERS = { url: 'https://www.frommers.com/destinations/sosua/planning-a-trip/', checked: CHECKED };
const CABARETE_COM = { url: 'https://cabarete.com/supermarkets-and-colmados-in-cabarete-sosua/', checked: CHECKED };
const DRR = { url: 'https://drrevealed.com/blog/travel-guides/sos-a-travel-guide-2026-everything-you-need-to-know-before-you-go', checked: CHECKED };
const WORKFIT = { url: 'https://workfitdr.com/memberships/', checked: GYMS_CHECKED };
const SOV = { url: 'https://sosuaoceanvillage.com/amenities/sov-gym', checked: GYMS_CHECKED };

/** Groups, in page order. Their headings are the services.group.* strings. */
export const SERVICE_GROUPS = ['urgent', 'health', 'shops', 'money', 'fitness'];

export const SERVICES = [
  {
    id: 'call-911',
    group: 'urgent',
    name: { en: 'Dial 911', es: 'Marca el 911' },
    text: {
      en: 'One number for police, ambulance and firefighters, and it works in Sosúa.',
      es: 'Un solo número para policía, ambulancia y bomberos, y funciona en Sosúa.',
    },
    sources: [GODR_TIPS, PRESIDENCY_911],
  },
  {
    id: 'centro-medico-cabarete',
    group: 'urgent',
    type: 'Hospital',
    name: { en: 'Centro Médico Cabarete', es: 'Centro Médico Cabarete' },
    text: {
      en: 'A private hospital with an emergency room open 24 hours. It is in Sosúa in spite of its name: on the main road toward Cabarete, just past Sirena Market. The town’s public hospital was still being built in October 2026.',
      es: 'Un hospital privado con emergencias las 24 horas. A pesar del nombre está en Sosúa: en la carretera principal hacia Cabarete, poco después de Sirena Market. El hospital público del pueblo seguía en obras en octubre de 2026.',
    },
    map: { query: 'Centro Médico Cabarete', kind: 'place' },
    sources: [CMC, LIVING_INDEX, CASA_LINDA, onMaps('Centro Médico Cabarete')],
  },
  {
    id: 'bournigal',
    group: 'urgent',
    type: 'Hospital',
    town: 'Puerto Plata',
    name: { en: 'Centro Médico Bournigal', es: 'Centro Médico Bournigal' },
    text: {
      en: 'A bigger private hospital, in Puerto Plata, with emergencies around the clock too. Its website says that it takes most international and travel insurance and has a team that helps foreign patients in English, German and French.',
      es: 'Un hospital privado más grande, en Puerto Plata, también con emergencias a toda hora. Su web dice que acepta la mayoría de los seguros internacionales y de viaje, y que tiene un equipo que ayuda a los pacientes extranjeros en inglés, alemán y francés.',
    },
    map: { query: 'Centro Médico Bournigal Puerto Plata', kind: 'place' },
    sources: [BOURNIGAL, CASA_LINDA, onMaps('Centro Médico Bournigal Puerto Plata')],
  },
  {
    id: 'tourist-police',
    group: 'urgent',
    type: 'PoliceStation',
    name: { en: 'Tourist police', es: 'Policía de turismo' },
    text: {
      en: 'POLITUR, known as CESTUR until 2021, looks after visitors and helps if you have to report something. Its office is near Centro Médico Cabarete.',
      es: 'La POLITUR, llamada CESTUR hasta 2021, atiende a los visitantes y ayuda si tienes que denunciar algo. Su oficina está cerca del Centro Médico Cabarete.',
    },
    // The old name on purpose: it opens this one office. Searching for POLITUR gives a list of two.
    map: { query: 'CESTUR Sosúa', kind: 'spot' },
    sources: [CANADA, POLITUR, onMaps('CESTUR Sosúa')],
  },

  {
    id: 'dr-jean',
    group: 'health',
    type: 'MedicalClinic',
    name: { en: 'Dr Jean Medical Clinic', es: 'Dr Jean Medical Clinic' },
    text: {
      en: 'A doctor you can see without an appointment, in Plaza Internacional, on the main road past Sirena Market. The clinic’s website says that it treats you in English, French, Creole or Spanish, and that the doctor also goes to hotels.',
      es: 'Un médico que atiende sin cita, en Plaza Internacional, en la carretera principal, pasando Sirena Market. La web del consultorio dice que atiende en español, inglés, francés y creole, y que el doctor también va a los hoteles.',
    },
    map: { query: 'DR JEAN Medical Clinic Sosúa', kind: 'place' },
    sources: [DR_JEAN, onMaps('DR JEAN Medical Clinic Sosúa')],
  },
  {
    id: 'dentists',
    group: 'health',
    name: { en: 'Dentists', es: 'Dentistas' },
    text: {
      en: 'There are about a dozen, several of them on Dr. Rosen and Dr. Alejo Martínez streets, and some speak English. Compare their hours and reviews on the map, then call.',
      es: 'Hay cerca de una docena, varios en las calles Dr. Rosen y Dr. Alejo Martínez, y en algunos se habla inglés. Compara horarios y reseñas en el mapa y luego llama.',
    },
    map: { query: 'dentist Sosúa', kind: 'list' },
    sources: [CASA_LINDA, onMaps('dentist Sosúa')],
  },
  {
    id: 'farmacia-sosua',
    group: 'health',
    type: 'Pharmacy',
    name: { en: 'Farmacia Sosúa', es: 'Farmacia Sosúa' },
    text: {
      en: 'In the center, on Pedro Clisante street. Customers say in their Google reviews that the staff know their job and speak English.',
      es: 'En el centro, en la calle Pedro Clisante. Los clientes cuentan en sus reseñas de Google que el personal sabe lo que hace y habla inglés.',
    },
    map: { query: 'Farmacia Sosúa Pedro Clisante', kind: 'place' },
    sources: [FROMMERS, onMaps('Farmacia Sosúa Pedro Clisante')],
  },
  {
    id: 'farmacia-carol',
    group: 'health',
    type: 'Pharmacy',
    name: { en: 'Farmacia Carol', es: 'Farmacia Carol' },
    text: {
      en: 'Next to Sirena Market, on the main road. It is the one for the evening: Google Maps lists it as open until 11 PM every day.',
      es: 'Al lado de Sirena Market, en la carretera principal. Es la que sirve de noche: Google Maps indica que abre todos los días hasta las 11 de la noche.',
    },
    map: { query: 'Farmacia Carol Sosúa', kind: 'place' },
    sources: [onMaps('Farmacia Carol Sosúa')],
  },

  {
    id: 'playero',
    group: 'shops',
    type: 'GroceryStore',
    name: { en: 'Supermercado Playero', es: 'Supermercado Playero' },
    text: {
      en: 'On the main road where you turn into El Batey, next to the police station. It has the widest choice of imported food, a butcher, cheese and hot meals to take away.',
      es: 'En la carretera principal, a la entrada de El Batey, junto a la estación de policía. Es el que más comida importada tiene, además de carnicería, quesos y platos calientes para llevar.',
    },
    map: { query: 'Supermercado Playero Sosúa', kind: 'place' },
    sources: [CABARETE_COM, LIVING_INDEX, onMaps('Supermercado Playero Sosúa')],
  },
  {
    id: 'sirena-market',
    group: 'shops',
    type: 'GroceryStore',
    name: { en: 'Sirena Market', es: 'Sirena Market' },
    text: {
      en: 'Another large supermarket, farther along the main road toward Cabarete. Google Maps lists it as open 24 hours.',
      es: 'Otro supermercado grande, más adelante en la carretera principal, hacia Cabarete. Google Maps indica que abre las 24 horas.',
    },
    map: { query: 'Sirena Market Sosúa', kind: 'place' },
    sources: [onMaps('Sirena Market Sosúa')],
  },
  {
    id: 'colmados',
    group: 'shops',
    name: { en: 'Colmados', es: 'Colmados' },
    text: {
      en: 'The small corner shops of every neighborhood, for water, bread, milk or a snack. Many stay open until 10 or 11 PM.',
      es: 'Las tiendas pequeñas de cada barrio, para comprar agua, pan, leche o algo de picar. Muchos abren hasta las 10 o las 11 de la noche.',
    },
    map: { query: 'colmado Sosúa', kind: 'list' },
    sources: [CABARETE_COM, onMaps('colmado Sosúa')],
  },

  {
    id: 'banks',
    group: 'money',
    name: { en: 'Banks and ATMs', es: 'Bancos y cajeros' },
    text: {
      en: 'Banco Popular, Banreservas, BHD and Banco Santa Cruz are in the center, on Dr. Alejo Martínez and Pedro Clisante streets. Google Maps lists the ATM at Banco Popular as open 24 hours.',
      es: 'El Banco Popular, el Banreservas, el BHD y el Banco Santa Cruz están en el centro, en las calles Dr. Alejo Martínez y Pedro Clisante. Google Maps indica que el cajero del Banco Popular funciona las 24 horas.',
    },
    map: { query: 'bank Sosúa', kind: 'list' },
    sources: [DRR, onMaps('bank Sosúa')],
  },
  {
    id: 'exchange',
    group: 'money',
    name: { en: 'Changing dollars or euros', es: 'Cambiar dólares o euros' },
    text: {
      en: 'A bank gives you a better rate than the hotel desk. There are also exchange offices on Pedro Clisante and Dr. Rosen streets: ask for the rate before you hand over your money.',
      es: 'Un banco te da mejor tasa que la recepción del hotel. También hay casas de cambio en las calles Pedro Clisante y Dr. Rosen: pregunta la tasa antes de entregar el dinero.',
    },
    map: { query: 'currency exchange Sosúa', kind: 'list' },
    sources: [DRR, onMaps('currency exchange Sosúa')],
  },
  {
    id: 'laundry',
    group: 'money',
    name: { en: 'Laundry', es: 'Lavandería' },
    text: {
      en: 'There are several in the center, such as Laundry Tejada on Dr. Alejo Martínez street and Family Laundry on Dr. Rosen. They close around 6 PM.',
      es: 'Hay varias en el centro, como Laundry Tejada, en la calle Dr. Alejo Martínez, y Family Laundry, en la Dr. Rosen. Cierran cerca de las 6 de la tarde.',
    },
    map: { query: 'laundry Sosúa', kind: 'list' },
    sources: [onMaps('laundry Sosúa')],
  },

  {
    id: 'workfit',
    group: 'fitness',
    type: 'ExerciseGym',
    name: { en: 'WorkFit Gym', es: 'WorkFit Gym' },
    text: {
      en: 'In the center, on Dr. Rosen street, with weights and cardio machines, personal trainers and classes such as Zumba and yoga. Its website offers passes for one day, three days or a week. Closed on Sundays.',
      es: 'En el centro, en la calle Dr. Rosen, con pesas y máquinas de cardio, entrenadores personales y clases como zumba y yoga. Su web ofrece pases de un día, tres días o una semana. Los domingos cierra.',
    },
    map: { query: 'WorkFit Gym Sosúa', kind: 'place' },
    sources: [WORKFIT, onMaps('WorkFit Gym Sosúa', GYMS_CHECKED)],
  },
  {
    id: 'rizz-gym',
    group: 'fitness',
    type: 'ExerciseGym',
    name: { en: 'Rizz Gym & Spa', es: 'Rizz Gym & Spa' },
    text: {
      en: 'On Minerva Mirabal street. Google Maps lists it as open 24 hours every day, and visitors say in their reviews that you can pay for a single visit.',
      es: 'En la calle Minerva Mirabal. Google Maps indica que abre las 24 horas todos los días, y los visitantes cuentan en sus reseñas que se puede pagar una sola visita.',
    },
    map: { query: 'Rizz Gym & Spa Sosúa', kind: 'place' },
    sources: [onMaps('Rizz Gym & Spa Sosúa', GYMS_CHECKED)],
  },
  {
    id: 'platinums-gym',
    group: 'fitness',
    type: 'ExerciseGym',
    name: { en: 'Platinum’s Gym', es: 'Platinum’s Gym' },
    text: {
      en: 'On Pedro Clisante street, near Playa Sosúa. Its customers mention in their Google reviews the terrace, with a view, and the stairs: it is several floors up. Closed on Sundays.',
      es: 'En la calle Pedro Clisante, cerca de Playa Sosúa. Sus clientes mencionan en las reseñas de Google la terraza, que tiene vista, y las escaleras: está varios pisos arriba. Los domingos cierra.',
    },
    map: { query: 'Platinum’s Gym Sosúa', kind: 'place' },
    sources: [onMaps('Platinum’s Gym Sosúa', GYMS_CHECKED)],
  },
  {
    id: 'sov-gym',
    group: 'fitness',
    type: 'ExerciseGym',
    name: { en: 'SOV Gym', es: 'SOV Gym' },
    text: {
      en: 'Inside Sosúa Ocean Village, on the main road toward Cabarete: two floors with an ocean view, a large cardio area and a boxing room. It opens on weekends too, and takes a break from 2 to 3 PM.',
      es: 'Dentro de Sosúa Ocean Village, en la carretera principal hacia Cabarete: dos pisos con vista al mar, una zona amplia de cardio y una sala de boxeo. Abre también los fines de semana y hace una pausa de 2 a 3 de la tarde.',
    },
    map: { query: 'SOV Gym Sosúa', kind: 'place' },
    sources: [SOV, onMaps('SOV Gym Sosúa', GYMS_CHECKED)],
  },
];
