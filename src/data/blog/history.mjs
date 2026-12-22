/** history.mjs — How Sosúa came to be: the banana port, the refugees of 1940 and the beach town. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'history',
  slug: { en: 'history-of-sosua', es: 'historia-de-sosua' },
  published: '2026-12-22',
  photo: 'assets/img/blog/sosua-history.webp',
  topic: { en: 'History', es: 'Historia' },
  title: { en: 'History of Sosúa: bananas, refugees and the beach', es: 'Historia de Sosúa: el guineo, los refugiados y la playa' },
  description: {
    en: 'How a banana port on the Dominican north coast became a refuge for Jews who escaped Nazi Europe, and what you can still see of that story in Sosúa today.',
    es: 'Cómo un puerto bananero de la costa norte se convirtió en refugio de judíos que escaparon de la Europa nazi, y qué queda de esa historia en Sosúa.',
  },
  h1: { en: 'The history of Sosúa', es: 'La historia de Sosúa' },
  answer: {
    en: 'Sosúa was a banana port of the United Fruit Company until 1916. In 1940 it became a farming settlement for Jewish refugees who had escaped Nazi Europe: the Dominican Republic had offered to take up to 100,000 people, and fewer than 1,000 managed to arrive. Most left after the war. Tourism came once the Puerto Plata airport opened, in 1979.',
    es: 'Sosúa fue un puerto bananero de la United Fruit Company hasta 1916. En 1940 se convirtió en una colonia agrícola para refugiados judíos que habían escapado de la Europa nazi: la República Dominicana ofreció recibir hasta 100,000 personas y lograron llegar menos de 1,000. La mayoría se fue después de la guerra. El turismo llegó cuando abrió el aeropuerto de Puerto Plata, en 1979.',
  },
  sections: [
    {
      id: 'name',
      heading: { en: 'Where the name comes from', es: 'De dónde viene el nombre' },
      body: [
        { p: {
          en: 'The town takes its name from the Sosúa River, which ends in the bay. According to the virtual museum kept by the settlers’ families, the word means “worm” in the language of the Chibchas, a people of northern South America.',
          es: 'El pueblo toma su nombre del río Sosúa, que desemboca en la bahía. Según el museo virtual que mantienen las familias de los colonos, la palabra significa “gusano” en la lengua de los chibchas, un pueblo del norte de Sudamérica.',
        } },
      ],
    },
    {
      id: 'banana-port',
      heading: { en: 'The banana port, until 1916', es: 'El puerto bananero, hasta 1916' },
      body: [
        { p: {
          en: 'At the start of the 20th century the United Fruit Company covered the land around Sosúa with more than 1.5 million banana trees. A private railway carried the fruit to the beach, where barges took it out to the ships. In 1900 it sent 230,000 bunches to the United States; in 1907, 640,000.',
          es: 'A principios del siglo XX, la United Fruit Company cubrió las tierras de Sosúa con más de 1.5 millones de matas de guineo. Un ferrocarril privado llevaba la fruta hasta la playa y unas barcazas la acercaban a los barcos. En 1900 salieron 230,000 racimos hacia Estados Unidos; en 1907, 640,000.',
        } },
        { p: {
          en: 'It did not last. After years of bad weather on soil that did not suit bananas, the company closed the plantation in 1916. It left some twenty houses and a few barracks, where wealthy families from Santiago spent their summers in the 1920s. In 1938 the dictator Rafael Trujillo bought the whole property.',
          es: 'No duró. Tras años de mal tiempo y en un suelo que no era bueno para el guineo, la compañía cerró la plantación en 1916. Dejó unas veinte casas y varios barracones, donde familias adineradas de Santiago pasaban el verano en los años 20. En 1938, el dictador Rafael Trujillo compró toda la propiedad.',
        } },
      ],
    },
    {
      id: 'why-here',
      heading: { en: 'Why the refugees came here', es: 'Por qué los refugiados vinieron aquí' },
      body: [
        { p: {
          en: 'In July 1938, delegates of 32 countries met in Evian, France, to decide who would take in the Jews fleeing Germany and Austria. Only the Dominican Republic offered to receive a large number: up to 100,000.',
          es: 'En julio de 1938, delegados de 32 países se reunieron en Evian, Francia, para decidir quién recibiría a los judíos que huían de Alemania y Austria. Solo la República Dominicana ofreció aceptar a un número grande: hasta 100,000.',
        } },
        { p: {
          en: 'The offer saved lives, but it was not selfless. The United States Holocaust Memorial Museum explains that Trujillo saw the refugees as a way to make the population whiter, one year after thousands of Haitians were massacred in the country on his orders.',
          es: 'La oferta salvó vidas, pero no fue desinteresada. El Museo del Holocausto de Estados Unidos explica que Trujillo vio en los refugiados una forma de blanquear la población, un año después de la matanza de miles de haitianos en el país, ordenada por él.',
        } },
        { p: {
          en: 'A Jewish aid organization from New York, the Joint, created an association called DORSA to run the settlement, and the contract was signed on January 30, 1940. Then the war closed the way out of Europe. The country issued about 5,000 visas, and only 645 Jews reached it between 1938 and 1945, by that museum’s count. The Joint’s archives speak of more than 700 settlers in Sosúa over the years.',
          es: 'Una organización judía de ayuda con sede en Nueva York, el Joint, creó una asociación llamada DORSA para dirigir la colonia, y el contrato se firmó el 30 de enero de 1940. Después, la guerra cerró la salida de Europa. El país emitió unas 5,000 visas y solo 645 judíos llegaron entre 1938 y 1945, según ese museo. Los archivos del Joint hablan de más de 700 colonos en Sosúa a lo largo de los años.',
        } },
      ],
    },
    {
      id: 'the-settlement',
      heading: { en: 'Life in the settlement', es: 'La vida en la colonia' },
      body: [
        { p: {
          en: 'The first settlers arrived in May 1940. They were mostly city people, and they were given land, ten cows, a mule and a horse to start a farm on the old banana plantation. The crops failed. What worked was cattle, and from it came the dairy cooperative behind [Sosúa cheese](post:cheese).',
          es: 'Los primeros colonos llegaron en mayo de 1940. Eran sobre todo gente de ciudad, y recibieron tierra, diez vacas, un mulo y un caballo para empezar una finca en la antigua plantación. Los cultivos fracasaron. Lo que funcionó fue el ganado, y de ahí salió la cooperativa lechera del [queso de Sosúa](post:cheese).',
        } },
        { p: {
          en: 'That same year they opened a school, a synagogue and a cemetery. Many more men than women came, so marriages with Dominicans were common. The children of the Dominican workers went to the settlers’ school too.',
          es: 'Ese mismo año abrieron una escuela, una sinagoga y un cementerio. Llegaron muchos más hombres que mujeres, así que los matrimonios con dominicanos fueron frecuentes. A la escuela de los colonos iban también los hijos de los trabajadores dominicanos.',
        } },
        { p: {
          en: 'On June 20, 1959, while Trujillo’s forces were fighting an expedition of exiles that had come from Cuba to overthrow him, his air force strafed and bombed the town and the beach. Nobody was hurt, but people who had escaped the Holocaust spent hours hiding under their beds.',
          es: 'El 20 de junio de 1959, mientras las fuerzas de Trujillo combatían una expedición de exiliados que venía de Cuba a derrocarlo, su fuerza aérea ametralló y bombardeó el pueblo y la playa. No hubo heridos, pero personas que habían escapado del Holocausto pasaron horas escondidas debajo de la cama.',
        } },
      ],
    },
    {
      id: 'tourism',
      heading: { en: 'From farm town to beach town', es: 'De pueblo agrícola a pueblo de playa' },
      body: [
        { p: {
          en: 'Most settlers moved to the United States after the war, and by 1961 about 150 Jews were left. In 1979 the international airport opened 15 minutes away, and El Batey, the land the settlers had worked, became the tourist part of town.',
          es: 'La mayoría de los colonos se mudó a Estados Unidos después de la guerra, y en 1961 quedaban unos 150 judíos. En 1979 abrió el aeropuerto internacional, a 15 minutos, y El Batey, la tierra que habían trabajado los colonos, se convirtió en la zona turística.',
        } },
        { table: {
          caption: { en: 'Sosúa in dates', es: 'Sosúa en fechas' },
          head: [{ en: 'Year', es: 'Año' }, { en: 'What happened', es: 'Qué pasó' }],
          rows: [
            ['1916', { en: 'The United Fruit Company closes its banana plantation', es: 'La United Fruit Company cierra su plantación de guineo' }],
            ['1938', { en: 'Trujillo buys the land; in Evian, the country offers to take in refugees', es: 'Trujillo compra las tierras; en Evian, el país ofrece recibir refugiados' }],
            ['1940', { en: 'The first Jewish settlers arrive', es: 'Llegan los primeros colonos judíos' }],
            ['1941', { en: 'The dairy cooperative starts', es: 'Nace la cooperativa lechera' }],
            ['1959', { en: 'The Dominican Air Force bombs the town', es: 'La Fuerza Aérea Dominicana bombardea el pueblo' }],
            ['1979', { en: 'The Puerto Plata airport opens', es: 'Abre el aeropuerto de Puerto Plata' }],
            ['2026', { en: 'The renovated beachfront of Playa Sosúa opens, and a renovation of the Jewish Museum is announced', es: 'Se inaugura el frente renovado de Playa Sosúa y se anuncia la renovación del Museo Judío' }],
          ],
        } },
      ],
    },
    {
      id: 'what-to-see',
      heading: { en: 'What you can still see', es: 'Qué se puede ver hoy' },
      body: [
        { photo: 'assets/img/activities/jewish-museum.webp' },
        { list: [
          {
            en: '**The synagogue and the [Jewish Museum](page:activities#jewish-museum)**, in El Batey. The wooden synagogue dates from the first years of the settlement. The museum has opened irregularly in recent years and its renovation was announced in 2026, so check before you go.',
            es: '**La sinagoga y el [Museo Judío](page:activities#jewish-museum)**, en El Batey. La sinagoga, de madera, es de los primeros años de la colonia. El museo ha abierto de forma irregular en los últimos años y en 2026 se anunció su renovación, así que confirma antes de ir.',
          },
          {
            en: '**Los Pilotillos**, at the east end of Playa Sosúa: cement posts of the banana port. The settlers’ children used to dive from them.',
            es: '**Los Pilotillos**, en el extremo este de Playa Sosúa: postes de cemento del puerto bananero. Los hijos de los colonos se tiraban al agua desde ellos.',
          },
          {
            en: '**The street names.** Dr. Rosen and David Stern streets are named after founders of the settlement.',
            es: '**Los nombres de las calles.** Las calles Dr. Rosen y David Stern llevan el nombre de fundadores de la colonia.',
          },
          {
            en: '**Parque Mirador**, above the ocean, with a large white Star of David in honor of the refugees.',
            es: '**El Parque Mirador**, frente al océano, con una gran estrella de David blanca en honor a los refugiados.',
          },
          {
            en: '**The Jewish cemetery**, opened in 1940, about 2 km from El Batey.',
            es: '**El cementerio judío**, abierto en 1940, a unos 2 km de El Batey.',
          },
          {
            en: '**The departure lounge of the Puerto Plata airport**, where a set of photographs showed the settlers at work, at school and at prayer when a reporter visited in 2023.',
            es: '**La sala de embarque del aeropuerto de Puerto Plata**, donde un reportaje de 2023 encontró una serie de fotografías de los colonos en el trabajo, la escuela y la oración.',
          },
        ] },
      ],
    },
  ],
  faqs: [
    {
      id: 'how-many-refugees',
      question: { en: 'How many Jewish refugees settled in Sosúa?', es: '¿Cuántos refugiados judíos se establecieron en Sosúa?' },
      answer: {
        en: 'Fewer than 1,000. The United States Holocaust Memorial Museum counts 645 Jews admitted to the country between 1938 and 1945, and the archives of the organization that paid for the settlement speak of more than 700 settlers.',
        es: 'Menos de 1,000. El Museo del Holocausto de Estados Unidos cuenta 645 judíos admitidos en el país entre 1938 y 1945, y los archivos de la organización que financió la colonia hablan de más de 700 colonos.',
      },
    },
    {
      id: 'jewish-community-today',
      question: { en: 'Is there still a Jewish community in Sosúa?', es: '¿Queda una comunidad judía en Sosúa?' },
      answer: {
        en: 'A small one. In 2023 its president estimated that 30 to 40 Jews lived in the town, with services in the old synagogue only on the main holidays.',
        es: 'Una pequeña. En 2023, su presidente calculaba que en el pueblo vivían entre 30 y 40 judíos, con servicios en la antigua sinagoga solo en las fiestas principales.',
      },
    },
    {
      id: 'sosua-before-1940',
      question: { en: 'Did people live in Sosúa before the refugees?', es: '¿Vivía gente en Sosúa antes de los refugiados?' },
      answer: {
        en: 'Yes. Los Charamicos, at the west end of the beach, was already a Dominican town. The settlers built El Batey, at the other end.',
        es: 'Sí. Los Charamicos, en el extremo oeste de la playa, ya era un pueblo dominicano. Los colonos construyeron El Batey, en el otro extremo.',
      },
    },
  ],
  pages: ['activities'],
  next: [{ page: 'activities', key: 'link.activities' }, { page: 'eat', key: 'link.eat' }],
  sources: [SRC.museumOrigins, SRC.ushmm, SRC.jdc, SRC.jvl, SRC.moment, SRC.ensegundos, SRC.museumSchool, SRC.museumSynagogue, SRC.museumCemetery, SRC.museumBombing, SRC.museumBeach, SRC.laOpinion, SRC.exploras, SRC.wikipediaEn],
};
