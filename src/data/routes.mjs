/**
 * routes.mjs — The public transport on the coast road, for the route planner of /getting-around/: the
 * stops, and the lines that run between them with their fares.
 *
 * Fares come from the drivers' printed sheets, one entry per row, in Dominican pesos per person. Each
 * line says from when its sheet is (`days`), because some are years old: the planner prints the date
 * next to the amount. When a new sheet comes, change the line's `fares`, `minimum`, `days`, the texts
 * that speak of its date and the date of its sources.
 *
 * A row of a sheet often covers a stretch ("La Ciénaga hasta Jardín Deportivo"). Its `to` has every
 * stop of the planner inside that stretch, by its place on the road in OpenStreetMap, and `also` the
 * smaller places the sheet names, which are only in the full list. A ride the sheet does not cover has
 * no entry: the planner says so instead of working one out.
 */

const USER = { by: 'user', checked: '2026-12-22' };
/** The road, with the places the sheets name. */
const OSM = { url: 'https://www.openstreetmap.org/#map=12/19.7300/-70.5000', checked: '2026-12-22' };
const OSM_SOSUA_STOP = { url: 'https://www.openstreetmap.org/node/2379322068', checked: '2026-12-22' };
/** The one in the center: around it are the Metro terminal, the taxis and the town's buses. */
const OSM_TEXACO = { url: 'https://www.openstreetmap.org/node/351954273', checked: '2026-12-22' };
const OSM_RIO_STOP = { url: 'https://www.openstreetmap.org/node/2379323775', checked: '2026-12-22' };
/** The toll booth of the airport, where the cars leave you: "Peaje" on their sheet is that place, not a charge. */
const OSM_AIRPORT = { url: 'https://www.openstreetmap.org/?mlat=19.7538&mlon=-70.5614#map=17/19.7538/-70.5614', checked: '2026-12-22' };

/** A place with the same name in both languages. */
const same = (name) => ({ en: name, es: name });

/** Every stop the planner offers, along the road from west to east. */
export const STOPS = [
  { id: 'puerto-plata', name: same('Puerto Plata') },
  { id: 'playa-dorada', name: same('Playa Dorada') },
  { id: 'cupey', name: same('Cupey') },
  { id: 'gran-parada', name: same('Gran Parada') },
  { id: 'los-ciruelos', name: same('Los Ciruelos') },
  { id: 'montellano', name: same('Montellano') },
  { id: 'cangrejo', name: same('Cangrejo') },
  { id: 'el-saman', name: same('El Samán') },
  { id: 'airport', name: { en: 'Puerto Plata airport', es: 'Aeropuerto de Puerto Plata' } },
  { id: 'la-union', name: same('La Unión') },
  { id: 'sosua', name: same('Sosúa') },
  { id: 'perla-marina', name: same('Perla Marina') },
  { id: 'la-cienaga', name: same('La Ciénaga') },
  { id: 'cabarete', name: same('Cabarete') },
  { id: 'islabon', name: same('Islabón') },
  { id: 'sabaneta', name: same('Sabaneta de Yásica') },
  { id: 'gaspar-hernandez', name: same('Gaspar Hernández') },
  { id: 'la-ermita', name: same('La Ermita') },
  { id: 'las-yaguas', name: same('Las Yaguas') },
  { id: 'rio-san-juan', name: same('Río San Juan') },
];

/** The ride the planner opens with. */
export const FIRST = { from: 'sosua', to: 'puerto-plata' };

/** The stops from one to another, both included. */
function stretch(from, to) {
  const ids = STOPS.map((s) => s.id);
  return ids.slice(ids.indexOf(from), ids.indexOf(to) + 1);
}

/** The shared cars between Puerto Plata and Sosúa. Their sheet is for the holidays. */
const CARRO = {
  id: 'carro',
  name: { en: 'Shared car (carro público)', es: 'Carro público' },
  stops: stretch('puerto-plata', 'sosua'),
  /** Where to catch it, for the stops where that is known better than "on the main road". */
  board: {
    'puerto-plata': {
      text: {
        en: 'At the Sosúa stop (“Parada Sosúa”), on Avenida Kunhardt, next to the Ricardo Limardo hospital.',
        es: 'En la Parada Sosúa, en la avenida Kunhardt, junto al hospital Ricardo Limardo.',
      },
      map: OSM_SOSUA_STOP.url,
    },
    airport: {
      text: {
        en: 'At the toll booth (“peaje”) at the airport entrance. The cars do not go up to the terminal.',
        es: 'En el peaje de la entrada del aeropuerto. Los carros no llegan hasta la terminal.',
      },
      map: OSM_AIRPORT.url,
    },
    sosua: {
      text: {
        en: 'On the main road, in front of the Texaco gas station.',
        es: 'En la carretera principal, frente a la estación de gasolina Texaco.',
      },
      map: OSM_TEXACO.url,
    },
  },
  /** Where it leaves you, for the stops where that is not obvious, and how the fare list names them. */
  drop: {
    airport: {
      en: 'At the toll booth (“peaje”) at the airport entrance. The cars do not go up to the terminal.',
      es: 'En el peaje de la entrada del aeropuerto. Los carros no llegan hasta la terminal.',
    },
  },
  names: {
    airport: { en: 'Puerto Plata airport (they drop you at the toll booth)', es: 'Aeropuerto de Puerto Plata (te dejan en el peaje)' },
  },
  about: {
    en: 'Each car takes 6 passengers: 4 in the back and 2 in the front. For a comfortable ride, pay for both front seats and have them to yourself.',
    es: 'En cada carro van 6 pasajeros: 4 atrás y 2 delante. Si quieres ir cómodo, paga los dos puestos de delante y vas solo en ese asiento.',
  },
  frontSeats: 2,
  nightFrom: '18:00',
  days: { from: '2026-12-09', to: '2027-01-01' },
  dated: {
    en: 'Holiday fares from the drivers’ list, valid from {from} to {to}.',
    es: 'Precios navideños de la lista de los choferes, válidos del {from} al {to}.',
  },
  minimum: { day: 50, night: 60 },
  fares: [
    { from: 'puerto-plata', to: ['sosua'], day: 100, night: 120 },
    { from: 'puerto-plata', to: ['playa-dorada', 'gran-parada', 'montellano'], day: 60, night: 70 },
    { from: 'puerto-plata', to: ['cangrejo'], day: 75, night: 85 },
    { from: 'puerto-plata', to: ['el-saman'], day: 80, night: 90 },
    { from: 'puerto-plata', to: ['la-union'], day: 85, night: 95 },
    { from: 'puerto-plata', to: ['airport'], day: 100, night: 100 },
    { from: 'cupey', to: ['sosua'], day: 85, night: 95 },
    { from: 'gran-parada', to: ['airport'], day: 70, night: 70 },
    { from: 'gran-parada', to: ['la-union'], day: 70, night: 80 },
    { from: 'sosua', to: ['airport'], day: 60, night: 60 },
    { from: 'sosua', to: ['cangrejo', 'montellano'], day: 60, night: 70 },
    { from: 'sosua', to: ['los-ciruelos', 'gran-parada'], day: 75, night: 85 },
    { from: 'sosua', to: ['la-union'], day: 50, night: 60 },
  ],
  sources: [USER, OSM, OSM_SOSUA_STOP, OSM_AIRPORT, OSM_TEXACO],
};

/** The minibuses of the whole coast road. Their sheet also has a fare for students in uniform (25). */
const GUAGUA = {
  id: 'guagua',
  name: { en: 'Guagua (minibus)', es: 'Guagua' },
  stops: stretch('puerto-plata', 'rio-san-juan'),
  board: {
    'puerto-plata': {
      text: {
        en: 'At the Río San Juan stop (“Parada Río San Juan”), on Avenida Kunhardt, next to the Ricardo Limardo hospital.',
        es: 'En la Parada Río San Juan, en la avenida Kunhardt, junto al hospital Ricardo Limardo.',
      },
      map: OSM_RIO_STOP.url,
    },
    airport: {
      text: {
        en: 'On the main road outside the airport, on the side of the traffic going toward {end}, not at the terminal door. Wave one down as it goes by.',
        es: 'En la carretera principal, fuera del aeropuerto, en el lado que va hacia {end}, no en la puerta de la terminal. Hazle señas cuando pase.',
      },
    },
    'rio-san-juan': {
      text: { en: 'At the guagua stop in Río San Juan.', es: 'En la parada de guaguas de Río San Juan.' },
    },
  },
  drop: {
    airport: {
      en: 'On the main road outside the airport, not at the terminal door.',
      es: 'En la carretera principal, fuera del aeropuerto, no en la puerta de la terminal.',
    },
  },
  about: {
    en: 'About 20 people ride in each one. They only have a stop in Puerto Plata and in Río San Juan; anywhere else, wave one down as it goes by.',
    es: 'En cada una van unas 20 personas. Solo tienen parada en Puerto Plata y en Río San Juan; en el resto del camino las paras con la mano cuando pasan.',
  },
  days: { since: '2020-06-03' },
  /** Printed next to the amount, because the sheet is old. */
  priced: { en: 'per person, in June 2020', es: 'por persona, en junio de 2020' },
  dated: {
    en: 'The drivers’ list we have is from {since}, so the ride may cost more today. Ask before you get in.',
    es: 'La lista de los choferes que tenemos es del {since}, así que hoy puede costar más. Pregunta antes de subir.',
  },
  minimum: { day: 30 },
  fares: [
    { from: 'puerto-plata', to: ['rio-san-juan'], day: 200 },
    { from: 'puerto-plata', to: ['montellano'], also: ['Entrada La Brisa'], day: 30 },
    { from: 'puerto-plata', to: ['cangrejo'], day: 40 },
    { from: 'puerto-plata', to: ['el-saman', 'airport', 'la-union'], day: 50 },
    { from: 'puerto-plata', to: ['sosua'], day: 60 },
    { from: 'puerto-plata', to: ['perla-marina'], also: ['Choco', 'Casa de Piedra', 'Sol de Plata'], day: 70 },
    { from: 'puerto-plata', to: ['la-cienaga', 'cabarete'], also: ['Jardín Deportivo'], day: 80 },
    { from: 'puerto-plata', to: ['islabon', 'sabaneta'], also: ['Polanco'], day: 100 },
    { from: 'puerto-plata', to: ['gaspar-hernandez'], also: ['Caño Dulce'], day: 125 },
    { from: 'sosua', to: ['cupey', 'gran-parada'], day: 40 },
    { from: 'montellano', to: ['sosua'], day: 30 },
    { from: 'montellano', to: ['perla-marina'], also: ['Choco', 'Casa de Piedra', 'Sol de Plata'], day: 60 },
    { from: 'montellano', to: ['cabarete'], also: ['Entrada La Loma', 'Camino del Sol'], day: 70 },
    { from: 'montellano', to: ['islabon', 'sabaneta'], also: ['Polanco'], day: 80 },
    { from: 'gaspar-hernandez', to: ['cangrejo'], day: 100 },
    { from: 'montellano', to: ['gaspar-hernandez'], also: ['Caño Dulce'], day: 100 },
    { from: 'montellano', to: ['la-ermita', 'las-yaguas'], day: 120 },
    { from: 'montellano', to: ['rio-san-juan'], also: ['La Cantera'], day: 150 },
    { from: 'la-union', to: ['sosua'], day: 30 },
    { from: 'la-union', also: ['Choco', 'Casa de Piedra'], day: 50 },
    { from: 'la-union', to: ['la-cienaga'], day: 60 },
    { from: 'la-union', to: ['cabarete'], also: ['Camino del Sol'], day: 70 },
    { from: 'la-union', to: ['gaspar-hernandez'], day: 80 },
    { from: 'la-union', to: ['la-ermita'], day: 90 },
    { from: 'la-union', to: ['las-yaguas'], day: 100 },
    { from: 'la-union', to: ['rio-san-juan'], also: ['La Cantera'], day: 130 },
    { from: 'sosua', to: ['cabarete'], day: 30 },
    { from: 'sosua', to: ['islabon', 'sabaneta'], also: ['Polanco'], day: 50 },
    { from: 'sosua', to: ['la-ermita', 'las-yaguas'], day: 80 },
    { from: 'sosua', to: ['rio-san-juan'], day: 125 },
    { from: 'gaspar-hernandez', to: ['sabaneta'], day: 30 },
    { from: 'gaspar-hernandez', to: ['cabarete'], day: 40 },
    { from: 'gaspar-hernandez', to: ['la-cienaga'], day: 50 },
    { from: 'gaspar-hernandez', to: ['sosua'], day: 60 },
    { from: 'cabarete', to: ['la-ermita'], day: 70 },
    { from: 'cabarete', to: ['las-yaguas'], day: 80 },
    { from: 'cabarete', to: ['rio-san-juan'], also: ['La Cantera'], day: 100 },
    { from: 'sabaneta', to: ['las-yaguas'], day: 50 },
    { from: 'sabaneta', to: ['rio-san-juan'], day: 80 },
    { from: 'gaspar-hernandez', to: ['las-yaguas'], day: 40 },
    { from: 'gaspar-hernandez', to: ['rio-san-juan'], day: 50 },
  ],
  sources: [USER, OSM, OSM_RIO_STOP],
};

/** The lines, in the order the planner shows them. */
export const LINES = [CARRO, GUAGUA];
