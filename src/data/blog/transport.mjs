/** transport.mjs — How to use public transport in Sosúa: guaguas, carros públicos, motoconchos. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'transport',
  slug: { en: 'public-transport-in-sosua', es: 'transporte-publico-en-sosua' },
  published: '2026-12-22',
  photo: 'assets/img/blog/public-transport.webp',
  topic: { en: 'Getting around', es: 'Cómo moverse' },
  title: { en: 'How to use public transport in Sosúa', es: 'Cómo usar el transporte público en Sosúa' },
  description: {
    en: 'Guaguas, carros públicos and motoconchos in Sosúa: where to wait, how to flag one down, how to pay, how to ask for your stop and what to do at night.',
    es: 'Guaguas, carros públicos y motoconchos en Sosúa: dónde esperar, cómo pararlos, cómo pagar, cómo pedir tu parada y qué hacer de noche.',
  },
  h1: { en: 'How to use public transport in Sosúa', es: 'Cómo usar el transporte público en Sosúa' },
  answer: {
    en: 'Stand on the main road, on the side that goes your way, and wave at the guaguas (vans) or carros públicos (shared cars) that run between Puerto Plata, Sosúa, Cabarete and Río San Juan. Say where you are going, pay in pesos with small bills and tell the driver when you want to get off. For short trips in town there are motoconchos, the motorbike taxis: agree on the price first.',
    es: 'Párate en la carretera principal, en el lado que va hacia tu destino, y hazles señas a las guaguas o a los carros públicos que van entre Puerto Plata, Sosúa, Cabarete y Río San Juan. Di adónde vas, paga en pesos con billetes pequeños y avísale al chofer dónde te quedas. Para trayectos cortos en el pueblo están los motoconchos: acuerda el precio antes.',
  },
  sections: [
    {
      id: 'which-one',
      heading: { en: 'Which one to take', es: 'Cuál tomar' },
      body: [
        { table: {
          caption: { en: 'Public transport in Sosúa compared', es: 'El transporte público de Sosúa, comparado' },
          head: [{ en: 'Transport', es: 'Transporte' }, { en: 'What it is', es: 'Qué es' }, { en: 'Good for', es: 'Para qué sirve' }],
          rows: [
            ['Guagua', { en: 'A van with a fixed route, for up to about 25 people', es: 'Una van con ruta fija, para hasta unas 25 personas' }, { en: 'Puerto Plata, Cabarete, Río San Juan', es: 'Puerto Plata, Cabarete, Río San Juan' }],
            ['Carro público', { en: 'A shared car on the same road, often an old Corolla with a sign on the roof', es: 'Un carro compartido por la misma carretera, a menudo un Corolla viejo con un letrero en el techo' }, { en: 'The same route, with fewer stops', es: 'La misma ruta, con menos paradas' }],
            ['Motoconcho', { en: 'A motorbike with a driver', es: 'Una moto con chofer' }, { en: 'Short trips in town', es: 'Trayectos cortos en el pueblo' }],
            ['Caribe Tours', { en: 'A large bus with a ticket and a seat', es: 'Un autobús grande, con boleto y asiento' }, { en: 'Santiago and Santo Domingo', es: 'Santiago y Santo Domingo' }],
          ],
        } },
        { p: {
          en: 'If you would rather not depend on them for a day trip, four of our [excursions](page:excursions) include the pickup at your hotel and the way back.',
          es: 'Si para un paseo de un día prefieres no depender de ellos, cuatro de nuestras [excursiones](page:excursions) incluyen la recogida en tu hotel y el regreso.',
        } },
      ],
    },
    {
      id: 'guagua',
      heading: { en: 'How to take a guagua', es: 'Cómo tomar una guagua' },
      body: [
        { steps: [
          { en: '**Go to the main road** and stand on the side that goes your way. There are few marked stops.', es: '**Ve a la carretera principal** y párate en el lado que va hacia tu destino. Hay pocas paradas marcadas.' },
          { en: '**Read the windshield.** The route is on a sticker or a sign. At busy hours one passes every 5 or 10 minutes.', es: '**Lee el parabrisas.** La ruta va en una calcomanía o un letrero. En las horas de más movimiento pasa una cada 5 o 10 minutos.' },
          { en: '**Wave it down and say your stop** before you get in, so the driver or the helper knows.', es: '**Hazle señas y di tu parada** antes de subir, para que lo sepan el chofer o el cobrador.' },
          { en: '**Have pesos in small bills ready.** Ask the fare before you sit down, or watch what the others pay.', es: '**Ten a mano pesos en billetes pequeños.** Pregunta el pasaje antes de sentarte o fíjate en lo que pagan los demás.' },
          { en: '**Ask for your stop out loud** a little before you reach it: “Déjeme aquí, por favor.”', es: '**Pide tu parada en voz alta** un poco antes de llegar: “Déjeme aquí, por favor”.' },
        ] },
        { p: {
          en: 'They fill up, so keep your bag on your lap and your wallet where you can feel it. If your suitcase takes up a seat, pay for that seat too.',
          es: 'Van llenas, así que lleva el bolso en las piernas y la cartera donde la sientas. Si tu maleta ocupa un asiento, paga también ese puesto.',
        } },
      ],
    },
    {
      id: 'carro-publico',
      heading: { en: 'Carros públicos', es: 'Carros públicos' },
      body: [
        { p: {
          en: 'They work the same way. The driver honks to ask if you want a ride, and you squeeze in with whoever is already inside. They make fewer stops than a guagua, so they are usually faster, and some still run at night, for a higher fare. See [the fare of each ride](page:getting-around#route).',
          es: 'Funcionan igual. El chofer toca bocina para preguntarte si vas, y te acomodas con quienes ya estén dentro. Paran menos que la guagua, así que suelen ser más rápidos, y algunos siguen de noche, con un pasaje más alto. Mira [el precio de cada trayecto](page:getting-around#route).',
        } },
      ],
    },
    {
      id: 'motoconcho',
      heading: { en: 'Motoconchos', es: 'Motoconchos' },
      body: [
        { p: {
          en: 'They wait on the corners and will offer you a ride. Before you get on, agree on the price for the whole trip and choose a driver with a permit. Many wear a vest and carry the permit around the neck; if you don’t see it, ask.',
          es: 'Esperan en las esquinas y te van a ofrecer el viaje. Antes de montarte, acuerda el precio de todo el trayecto y elige un chofer con permiso. Muchos llevan chaleco y el permiso colgado al cuello; si no lo ves, pregunta.',
        } },
        { p: {
          en: 'Get off on the left: the muffler is on the right and it burns. They rarely carry a helmet for you, and [motorbike crashes are a real risk here](page:tips#motorbikes), so take a taxi at night, in the rain or on the highway.',
          es: 'Bájate por la izquierda: el mofle va a la derecha y quema. Casi nunca llevan un casco para ti, y [los accidentes de moto son un riesgo real](page:tips#motorbikes), así que ve en taxi de noche, con lluvia o por la carretera.',
        } },
      ],
    },
    {
      id: 'far',
      heading: { en: 'To Santiago and Santo Domingo', es: 'A Santiago y Santo Domingo' },
      body: [
        { p: {
          en: '[Caribe Tours](page:getting-around#buses) buses go from Sosúa to Santo Domingo by way of Puerto Plata and Santiago in about 5 hours. The station is a 10 to 15 minute walk from the center. Bring a sweater: the air conditioning is strong. For the peninsula to the east, see [how to get to Samaná](post:samana).',
          es: 'Los autobuses de [Caribe Tours](page:getting-around#buses) van de Sosúa a Santo Domingo por Puerto Plata y Santiago en unas 5 horas. La estación está a entre 10 y 15 minutos a pie del centro. Lleva un abrigo: el aire acondicionado es fuerte. Para ir a la península, al este, mira [cómo llegar a Samaná](post:samana).',
        } },
      ],
    },
    {
      id: 'phrases',
      heading: { en: 'Words that help', es: 'Palabras que vas a oír' },
      body: [
        { table: {
          caption: { en: 'Useful Spanish on public transport', es: 'Palabras del transporte dominicano' },
          head: [{ en: 'In Spanish', es: 'Palabra o frase' }, { en: 'What it means', es: 'Qué significa' }],
          rows: [
            ['¿Va para Cabarete?', { en: 'Are you going to Cabarete?', es: 'Para confirmar la ruta antes de subir' }],
            ['¿Cuánto es el pasaje?', { en: 'How much is the fare?', es: 'Para preguntar el precio por persona' }],
            ['Déjeme aquí, por favor', { en: 'Let me off here, please', es: 'Para bajarte' }],
            ['Cobrador', { en: 'The helper who collects the fares', es: 'El ayudante que cobra los pasajes' }],
            ['Carro de concho', { en: 'Another name for a carro público', es: 'Otro nombre del carro público' }],
          ],
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'guagua-at-night',
      question: { en: 'Do guaguas run at night in Sosúa?', es: '¿Hay guaguas de noche en Sosúa?' },
      answer: {
        en: 'Don’t count on them. They run from early morning until the evening. After dark some shared cars still pass, with a higher fare, but a taxi is the safer choice.',
        es: 'No cuentes con ellas. Pasan desde temprano en la mañana hasta el anochecer. De noche todavía pasan algunos carros públicos, con un pasaje más alto, pero lo más seguro es un taxi.',
      },
    },
    {
      id: 'pay-in-dollars',
      question: { en: 'Can I pay for a guagua in dollars or by card?', es: '¿Se puede pagar la guagua en dólares o con tarjeta?' },
      answer: {
        en: 'Plan on cash in Dominican pesos, in small bills. Drivers may not have change for large ones.',
        es: 'Lleva efectivo en pesos dominicanos, en billetes pequeños. Puede que el chofer no tenga cambio para los grandes.',
      },
    },
    {
      id: 'guagua-from-airport',
      question: { en: 'Can I take a guagua from Puerto Plata airport to Sosúa?', es: '¿Se puede ir en guagua del aeropuerto de Puerto Plata a Sosúa?' },
      answer: {
        en: 'Yes, but not from the door: they pass on the main road outside the airport, on the way to Sosúa. With luggage or after dark, take a taxi; it is 15 to 20 minutes.',
        es: 'Sí, pero no desde la puerta: pasan por la carretera principal, fuera del aeropuerto, en dirección a Sosúa. Con equipaje o de noche, ve en taxi; son entre 15 y 20 minutos.',
      },
    },
  ],
  pages: ['getting-around', 'tips'],
  next: [{ page: 'getting-around', key: 'link.gettingAround' }, { page: 'tips', key: 'link.tips' }],
  sources: [SRC.wikivoyageSosua, SRC.wikivoyageCabarete, SRC.cabareteMove, SRC.condos, SRC.drr],
};
