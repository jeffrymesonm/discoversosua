/**
 * tips.mjs — Practical tips for visitors, in the groups the page shows them, each with its sources,
 * and the "Useful websites" block that stays empty (and hidden) until the user sends the pages to
 * recommend.
 *
 * Entry rules, health and safety come from official pages (the Dominican tourism ministry, the
 * British and Canadian governments, the CDC). A tip with a `link` sends the visitor to the official
 * page where the thing is done or kept up to date; rules that change often are not copied here.
 */

const DRR = { url: 'https://drrevealed.com/blog/travel-guides/sos-a-travel-guide-2026-everything-you-need-to-know-before-you-go', checked: '2026-12-22' };
const GODR_ENTRY = { url: 'https://www.godominicanrepublic.com/travel/entry-requirements', checked: '2026-12-22' };
const GODR_TIPS = { url: 'https://www.godominicanrepublic.com/travel/travel-tips', checked: '2026-12-22' };
const UK_SAFETY = { url: 'https://www.gov.uk/foreign-travel-advice/dominican-republic/safety-and-security', checked: '2026-12-22' };
const UK_HEALTH = { url: 'https://www.gov.uk/foreign-travel-advice/dominican-republic/health', checked: '2026-12-22' };
const CANADA = { url: 'https://travel.gc.ca/destinations/dominican-republic', checked: '2026-12-22' };
const CDC = { url: 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/dominican-republic', checked: '2026-12-22' };
/** Monthly rainfall of Puerto Plata, 1991-2020: June to September 55-90 mm, November 260 mm. */
const CLIMATE = { url: 'https://www.climatestotravel.com/climate/dominican-republic', checked: '2026-12-22' };
/** The regional 911 center, which names Sosúa among the towns it covers. */
const PRESIDENCY_911 = { url: 'https://presidencia.gob.do/noticias/presidente-abinader-inaugura-centro-de-operaciones-tecnologicas-del-sistema-9-1-1', checked: '2026-12-22' };
/** The tourist police itself: it took back the name POLITUR in May 2021 (Police Law 590-16). */
const POLITUR = { url: 'https://politur.gob.do/', checked: '2026-12-22' };
/** Driving times to Sosúa from each airport. */
const SG = { by: 'internal', note: 'sgcaribbeantransfertours sosua.html (driving times)', checked: '2026-12-22' };
/** The bank with the lowest fee comes from the user; Google Maps shows that its branch is open. */
const LOWEST_FEE = [{ by: 'user', checked: '2026-12-27' }, { url: 'https://www.google.com/maps/search/?api=1&query=Asociaci%C3%B3n%20La%20Nacional%20Sos%C3%BAa', checked: '2026-12-27' }];

/** Groups, in page order. Their headings are the tips.group.* strings. */
export const TIP_GROUPS = ['before', 'money', 'health', 'safety'];

export const TIPS = [
  {
    id: 'e-ticket',
    group: 'before',
    title: { en: 'The e-ticket is free', es: 'El e-ticket es gratis' },
    body: {
      en: 'It is the online form that every passenger on a commercial flight fills in to enter and to leave the country. The airline asks for it, so do it before you leave for the airport and keep both QR codes on your phone.',
      es: 'Es el formulario en línea que todo pasajero de un vuelo comercial llena para entrar y para salir del país. La aerolínea lo pide, así que hazlo antes de salir para el aeropuerto y guarda los dos códigos QR en el teléfono.',
    },
    link: { url: 'https://eticket.migracion.gob.do', label: { en: 'Official e-ticket form', es: 'Formulario oficial del e-ticket' } },
    sources: [GODR_ENTRY],
  },
  {
    id: 'passport',
    group: 'before',
    title: { en: 'Passport and visa', es: 'Pasaporte y visa' },
    body: {
      en: 'Travelers from the United States, Canada, the United Kingdom, the European Union and many other countries enter without a visa, with a return ticket. Staying more than 30 days means paying an extra fee on the way out. The official page says how long your passport must be valid.',
      es: 'Quienes viajan desde Estados Unidos, Canadá, Reino Unido, la Unión Europea y muchos otros países entran sin visa, con un boleto de regreso. Quedarse más de 30 días supone pagar un cargo extra a la salida. La página oficial dice cuánta vigencia debe tener el pasaporte.',
    },
    link: { url: 'https://www.godominicanrepublic.com/travel/entry-requirements', label: { en: 'Official entry requirements', es: 'Requisitos oficiales de entrada' } },
    sources: [GODR_ENTRY],
  },
  {
    id: 'airport',
    group: 'before',
    title: { en: 'Fly into Puerto Plata', es: 'Vuela a Puerto Plata' },
    body: {
      en: 'The Puerto Plata airport (POP) is 15 to 20 minutes from Sosúa. By road, Santiago (STI) is about an hour and a half away, Santo Domingo (SDQ) about 4 hours, and Punta Cana (PUJ) between 4 and a half and 5.',
      es: 'El aeropuerto de Puerto Plata (POP) está a entre 15 y 20 minutos de Sosúa. Por carretera, Santiago (STI) queda a una hora y media, Santo Domingo (SDQ) a unas 4 horas y Punta Cana (PUJ) a entre 4 y media y 5.',
    },
    sources: [DRR, SG],
  },
  {
    id: 'season',
    group: 'before',
    title: { en: 'Which months to choose', es: 'Qué meses elegir' },
    body: {
      en: 'On this coast it rains least from June to September and most in November and December. Hurricane season lasts from June to November, with September as its most active month.',
      es: 'En esta costa llueve menos de junio a septiembre y más en noviembre y diciembre. La temporada de huracanes dura de junio a noviembre, y septiembre es el mes más activo.',
    },
    sources: [CLIMATE, GODR_TIPS],
  },
  {
    id: 'visibility',
    group: 'before',
    title: { en: 'If you come to dive', es: 'Si vienes a bucear' },
    body: {
      en: 'Underwater visibility is at its best from March to September.',
      es: 'Bajo el agua se ve mejor de marzo a septiembre.',
    },
    sources: [DRR],
  },
  {
    id: 'insurance',
    group: 'before',
    title: { en: 'Insurance that covers the sea', es: 'Un seguro que cubra el mar' },
    body: {
      en: 'Check that your travel insurance includes medical care and the sports you have in mind, diving above all. Private clinics may want payment up front.',
      es: 'Comprueba que tu seguro de viaje incluya la atención médica y los deportes que piensas hacer, sobre todo el buceo. Las clínicas privadas pueden pedir el pago por adelantado.',
    },
    sources: [UK_HEALTH, UK_SAFETY, CANADA],
  },
  {
    id: 'language',
    group: 'before',
    title: { en: 'English will get you far', es: 'Se habla inglés' },
    body: {
      en: 'In El Batey most people in restaurants, hotels and dive shops speak English, and quite a few speak German, Italian or French. A little Spanish helps with motoconcho drivers and in Los Charamicos.',
      es: 'En El Batey casi todos en restaurantes, hoteles y centros de buceo hablan inglés, y bastantes también alemán, italiano o francés. Con los motoconchos y en Los Charamicos se habla sobre todo español.',
    },
    sources: [DRR],
  },

  {
    id: 'cash',
    group: 'money',
    title: { en: 'Small bills in pesos', es: 'Billetes pequeños en pesos' },
    body: {
      en: 'Many restaurants and hotels accept dollars, but you get more for your money in pesos. Keep small bills for guaguas and motoconchos.',
      es: 'Muchos restaurantes y hoteles aceptan dólares, pero en pesos te rinde más. Guarda billetes pequeños para las guaguas y los motoconchos.',
    },
    sources: [DRR],
  },
  {
    id: 'atm',
    group: 'money',
    title: { en: 'Use a bank’s ATM', es: 'Usa el cajero de un banco' },
    body: {
      en: 'It gives a better rate than the hotel desk. Pick one inside or beside a bank, such as Banco Popular or BHD, go by day, and leave the standalone machines alone.',
      es: 'Da mejor tasa que la recepción del hotel. Elige uno dentro o al lado de un banco, como el Banco Popular o el BHD, ve de día y evita las máquinas sueltas.',
    },
    sources: [DRR, GODR_TIPS, UK_SAFETY],
  },
  {
    id: 'atm-fee',
    group: 'money',
    title: { en: 'Pay less to withdraw cash', es: 'Paga menos por sacar dinero' },
    body: {
      en: 'If your card is from another country, go to Asociación La Nacional: its ATM has the lowest withdrawal fee in Sosúa. Look at the fee on the screen before you accept, because it can change.',
      es: 'Si tu tarjeta es de otro país, ve a la Asociación La Nacional: su cajero tiene la comisión por retiro más baja de Sosúa. Mira la comisión en la pantalla antes de aceptar, porque puede cambiar.',
    },
    sources: LOWEST_FEE,
  },
  {
    id: 'tipping',
    group: 'money',
    title: { en: 'What to tip', es: 'Cuánta propina dejar' },
    body: {
      en: 'A restaurant bill comes with the 18% tax (ITBIS) and a 10% service charge already in it. People usually leave around 10% more for whoever served them. Taxi drivers don’t expect anything extra.',
      es: 'La cuenta del restaurante ya trae el 18% de impuesto (ITBIS) y un 10% de servicio. Lo habitual es dejar cerca de otro 10% a quien te atendió. Los taxistas no esperan nada extra.',
    },
    sources: [GODR_TIPS],
  },
  {
    id: 'power',
    group: 'money',
    title: { en: 'Plugs and voltage', es: 'Enchufes y voltaje' },
    body: {
      en: 'The country runs on 110 volts with the plugs of the United States and Canada. Coming from Europe you need an adapter and a converter. Power cuts and surges happen outside the big resorts, so protect your electronics.',
      es: 'El país usa 110 voltios y los enchufes de Estados Unidos y Canadá. Si llegas de Europa, necesitas adaptador y convertidor. Fuera de los grandes resorts hay apagones y subidas de voltaje, así que protege tus aparatos.',
    },
    sources: [GODR_TIPS],
  },
  {
    id: 'phone',
    group: 'money',
    title: { en: 'A local SIM card', es: 'Una SIM local' },
    body: {
      en: 'Claro and Altice sell them to anyone with a passport and an unlocked phone. Wi-Fi is easy to find in hotels, cafés and restaurants.',
      es: 'Claro y Altice las venden a quien lleve su pasaporte y un teléfono desbloqueado. El wifi es fácil de encontrar en hoteles, cafés y restaurantes.',
    },
    sources: [GODR_TIPS, DRR],
  },

  {
    id: 'sea',
    group: 'health',
    title: { en: 'The bay is calm, but look first', es: 'La bahía es tranquila, pero mira antes' },
    body: {
      en: 'The bay is sheltered and suits children and beginners. Even so, many Dominican beaches have few lifeguards or none: ask people from the area where to swim and obey the warning flags.',
      es: 'La bahía está protegida y va bien para niños y principiantes. Aun así, muchas playas dominicanas tienen pocos salvavidas o ninguno: pregunta a la gente de la zona dónde bañarte y haz caso a las banderas de aviso.',
    },
    sources: [DRR, CANADA, UK_SAFETY],
  },
  {
    id: 'sun',
    group: 'health',
    title: { en: 'Sun at midday', es: 'El sol del mediodía' },
    body: {
      en: 'Wear sunscreen and look for shade between 10 AM and 4 PM, the strongest hours.',
      es: 'Ponte protector solar y busca la sombra entre las 10 de la mañana y las 4 de la tarde, las horas más fuertes.',
    },
    sources: [CDC],
  },
  {
    id: 'water',
    group: 'health',
    title: { en: 'Bottled water only', es: 'Solo agua embotellada' },
    body: {
      en: 'Tap water is not for drinking here. Buy it bottled.',
      es: 'Aquí el agua del grifo no se toma. Cómprala embotellada.',
    },
    sources: [GODR_TIPS],
  },
  {
    id: 'vaccines',
    group: 'health',
    title: { en: 'Vaccines and mosquitoes', es: 'Vacunas y mosquitos' },
    body: {
      en: 'See your doctor before the trip and bring your routine vaccines up to date. There is dengue, so use repellent and cover up. The CDC, the US health agency, does not recommend malaria medicine for Puerto Plata province, where Sosúa is.',
      es: 'Visita a tu médico antes del viaje y ponte al día con las vacunas de rutina. Hay dengue, así que usa repelente y ropa que cubra. Los CDC, la agencia de salud de Estados Unidos, no recomiendan medicina contra la malaria para la provincia de Puerto Plata, donde está Sosúa.',
    },
    link: { url: 'https://wwwnc.cdc.gov/travel/destinations/traveler/none/dominican-republic', label: { en: 'CDC advice for travelers', es: 'Consejos de los CDC (en inglés)' } },
    sources: [CDC, UK_HEALTH],
  },

  {
    id: 'emergency',
    group: 'safety',
    title: { en: '911 works in Sosúa', es: 'El 911 funciona en Sosúa' },
    body: {
      en: 'One number for police, ambulance and firefighters. The tourist police, POLITUR, look after visitors and help if you have to report something.',
      es: 'Un solo número para policía, ambulancia y bomberos. La policía de turismo, POLITUR, atiende a los visitantes y ayuda si tienes que denunciar algo.',
    },
    sources: [GODR_TIPS, PRESIDENCY_911, CANADA, POLITUR],
  },
  {
    id: 'night',
    group: 'safety',
    title: { en: 'After dark', es: 'De noche' },
    body: {
      en: 'Keep to the lit streets, don’t walk alone late, and take a taxi if you are staying outside the center.',
      es: 'Ve por las calles con luz, no camines sin compañía a altas horas y toma un taxi si te hospedas fuera del centro.',
    },
    sources: [DRR, UK_SAFETY],
  },
  {
    id: 'belongings',
    group: 'safety',
    title: { en: 'On the beach, watch your bag', es: 'En la playa, vigila el bolso' },
    body: {
      en: 'Theft of things left on the sand is the most common problem. Go in the water by turns, and leave your passport and jewelry in the hotel safe.',
      es: 'El robo de cosas que se dejan en la arena es el problema más común. Si van varios, báñense por turnos, y deja el pasaporte y las joyas en la caja fuerte del hotel.',
    },
    sources: [DRR, GODR_TIPS, UK_SAFETY],
  },
  {
    id: 'motorbikes',
    group: 'safety',
    title: { en: 'No helmet, no motoconcho', es: 'Sin casco, mejor en taxi' },
    body: {
      en: 'Many people die in motorbike and scooter crashes in this country, and drivers rarely have a helmet for the passenger. Ask for one; if there is none, go by taxi.',
      es: 'En este país mucha gente muere en accidentes de moto, y los conductores casi nunca tienen un casco para el pasajero. Pídelo; si no hay, ve en taxi.',
    },
    sources: [UK_SAFETY, DRR],
  },
];

/** Pages the user will recommend. Empty: the block stays hidden. */
export const USEFUL_SITES = [];
