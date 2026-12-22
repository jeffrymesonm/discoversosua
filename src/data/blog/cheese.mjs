/** cheese.mjs — Sosúa cheese: the refugees' dairy cooperative, CILCA, and Productos Sosúa. */
import { SRC } from './sources.mjs';

export const post = {
  id: 'cheese',
  slug: { en: 'sosua-cheese', es: 'queso-de-sosua' },
  published: '2026-12-22',
  photo: 'assets/img/blog/sosua-cheese.webp',
  topic: { en: 'Food', es: 'Comida' },
  title: { en: 'Sosúa cheese: how refugees built a dairy brand', es: 'El queso de Sosúa y la historia de Productos Sosúa' },
  description: {
    en: 'Sosúa cheese began in 1941, when Jewish refugees whose crops had failed turned to cows. The story of the CILCA cooperative and of the Productos Sosúa brand.',
    es: 'El queso de Sosúa nació en 1941, cuando los refugiados judíos cambiaron los cultivos por las vacas. La historia de la cooperativa CILCA y de Productos Sosúa.',
  },
  h1: { en: 'The story of Sosúa cheese', es: 'La historia del queso de Sosúa' },
  answer: {
    en: 'Sosúa cheese comes from a dairy cooperative that Jewish refugees started in 1941, after their crops failed. It was called CILCA, its cheese and butter were sold all over the country by the early 1950s, and it later became the brand Productos Sosúa. The brand was sold to a Mexican company in 2004, and dairy products are still made in Sosúa.',
    es: 'El queso de Sosúa viene de una cooperativa lechera que unos refugiados judíos fundaron en 1941, cuando fracasaron sus cultivos. Se llamaba CILCA, a principios de los años 50 vendía queso y mantequilla en todo el país y más tarde se convirtió en la marca Productos Sosúa. La marca se vendió a una empresa mexicana en 2004, y en Sosúa se siguen haciendo lácteos.',
  },
  sections: [
    {
      id: 'why-cows',
      heading: { en: 'First the crops failed', es: 'Primero fracasaron los cultivos' },
      body: [
        { p: {
          en: 'The refugees who [settled in Sosúa from 1940](post:history) were lawyers, doctors and shopkeepers sent to farm an old banana plantation. The soil was shallow and rocky, and the tomatoes they planted first did not sell. By 1941 it was clear that cattle did better than crops.',
          es: 'Los refugiados que [se establecieron en Sosúa desde 1940](post:history) eran abogados, médicos y comerciantes a los que les tocó cultivar una antigua plantación de guineo. El suelo era poco profundo y pedregoso, y los tomates que sembraron primero no se vendían. En 1941 ya estaba claro que el ganado daba mejor resultado que la siembra.',
        } },
        { p: {
          en: 'They began with 70 cows, a gift from the dictator Trujillo, and with money from DORSA, the association that ran the settlement. The cooperative they set up to sell cheese and butter became the main income of the colony.',
          es: 'Empezaron con 70 vacas que regaló el dictador Trujillo y con dinero de DORSA, la asociación que dirigía la colonia. La cooperativa que montaron para vender queso y mantequilla llegó a ser el principal ingreso de los colonos.',
        } },
      ],
    },
    {
      id: 'the-cooperative',
      heading: { en: 'One member, one vote', es: 'Un socio, un voto' },
      body: [
        { p: {
          en: 'CILCA stands for Cooperativa Industrial Lechera. The farmers milked twice a day and took the milk by horse and mule cart to the first plant, in a place called Bombita. Many of them bought shares, and each had one vote at the meetings.',
          es: 'CILCA son las siglas de Cooperativa Industrial Lechera. Los ganaderos ordeñaban dos veces al día y llevaban la leche en carretas de caballos y mulos hasta la primera planta, en un lugar llamado Bombita. Muchos compraron acciones, y cada uno tenía un voto en las reuniones.',
        } },
        { p: {
          en: 'At first the butter was kept in household refrigerators and sold from a small stand in front of the general store. From the 1950s to the 1980s the factory stood in El Batey, facing what is now Playa Morúa, with cool rooms where the cheese aged.',
          es: 'Al principio, la mantequilla se guardaba en neveras de casa y se vendía en un puestecito frente al colmado. De los años 50 a los 80, la fábrica estuvo en El Batey, frente a lo que hoy es la playa Morúa, con cuartos fríos donde maduraba el queso.',
        } },
      ],
    },
    {
      id: 'the-cheeses',
      heading: { en: 'The cheeses they made', es: 'Los quesos que hacían' },
      body: [
        { p: {
          en: 'In the late 1950s DORSA hired Howard Gordon, a cheese expert from the United States, to widen the range. Walter Biller, one of the settlers, managed the factory for many years. These are some of the cheeses that came out of it:',
          es: 'A finales de los años 50, DORSA contrató a Howard Gordon, un experto en quesos de Estados Unidos, para ampliar la variedad. Walter Biller, uno de los colonos, dirigió la fábrica durante muchos años. Estos son algunos de los quesos que salieron de allí:',
        } },
        { list: [
          { en: '**Holandés**, the Dutch style', es: '**Holandés**' },
          { en: '**Danés**, the Danish style', es: '**Danés**' },
          { en: '**Cheddar**', es: '**Cheddar**' },
          { en: '**Popular** and **Victory**, two of the house names', es: '**Popular** y **Victory**, dos nombres de la casa' },
        ] },
      ],
    },
    {
      id: 'the-meat',
      heading: { en: 'And the salami', es: 'Y el salami' },
      body: [
        { p: {
          en: 'The success of the dairy led to a second cooperative, La Ganadera, which made sausages and salami. The salami mixed beef and pork, so it was never kosher, and it became so popular that other Dominican companies began to make their own. Fried cheese and fried salami, next to eggs and mashed plantain, are still a classic Dominican breakfast.',
          es: 'El éxito de los lácteos llevó a una segunda cooperativa, La Ganadera, que hacía salchichas y salami. El salami mezclaba res y cerdo, así que nunca fue kosher, y se hizo tan popular que otras empresas dominicanas empezaron a hacer el suyo. El queso frito y el salami frito, con huevos y mangú, siguen siendo un desayuno típico dominicano.',
        } },
      ],
    },
    {
      id: 'today',
      heading: { en: 'What happened to the brand', es: 'Qué pasó con la marca' },
      body: [
        { p: {
          en: 'The two cooperatives merged in the late 1960s, and by the early 1970s everything was sold under one name, Productos Sosúa. The children of the settlers ran it until 2004, when it was sold to the Mexican group Sigma Alimentos.',
          es: 'Las dos cooperativas se unieron a finales de los años 60, y a principios de los 70 todo se vendía con un solo nombre, Productos Sosúa. Los hijos de los colonos la dirigieron hasta 2004, cuando se vendió al grupo mexicano Sigma Alimentos.',
        } },
        { p: {
          en: 'According to the settlers’ virtual museum, dairy production continues in Sosúa, in a newer plant. The brand no longer makes meat.',
          es: 'Según el museo virtual de los colonos, la producción de lácteos continúa en Sosúa, en una planta más nueva. La marca ya no hace embutidos.',
        } },
      ],
    },
  ],
  faqs: [
    {
      id: 'who-started-productos-sosua',
      question: { en: 'Who started Productos Sosúa?', es: '¿Quién fundó Productos Sosúa?' },
      answer: {
        en: 'Jewish refugees from Europe. The brand joined two of their cooperatives: CILCA, the dairy started in 1941, and La Ganadera, which made meat products.',
        es: 'Refugiados judíos de Europa. La marca unió dos de sus cooperativas: CILCA, la lechera que nació en 1941, y La Ganadera, que hacía productos de carne.',
      },
    },
    {
      id: 'cheese-still-made',
      question: { en: 'Is cheese still made in Sosúa?', es: '¿Todavía se hace queso en Sosúa?' },
      answer: {
        en: 'Dairy products are, according to the virtual museum of the settlers: the factory left El Batey and moved to a newer site in Sosúa. The brand has belonged to the Mexican company Sigma Alimentos since 2004.',
        es: 'Se siguen haciendo lácteos, según el museo virtual de los colonos: la fábrica dejó El Batey y pasó a un sitio más nuevo en Sosúa. La marca pertenece desde 2004 a la empresa mexicana Sigma Alimentos.',
      },
    },
  ],
  pages: ['eat'],
  next: [{ page: 'eat', key: 'link.eat' }, { page: 'activities', key: 'link.activities' }],
  sources: [SRC.museumCilca, SRC.laOpinion, SRC.hadassah, SRC.moment, SRC.jvl, SRC.ensegundos],
};
