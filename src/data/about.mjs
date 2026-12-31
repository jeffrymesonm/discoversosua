/**
 * about.mjs — "About us": who makes the guide, in the blocks and the markup of the blog posts
 * (rich-text.mjs). Who we are, where we live and whom we are partners with come from the user; the
 * rest says how the guide works today. Change it, and `updated`, when any of that changes.
 */
import { BRAND, EMAIL, SISTER } from '../site.mjs';
import { photoCredits } from './media.mjs';

/** One line of the photo credits: author, license and what the photo shows. */
const credit = ({ credit: { url, author, license, licenseUrl }, shows }) => {
  const link = `[${author}](${url.replaceAll('(', '%28').replaceAll(')', '%29')}), [${license}](${licenseUrl})`;
  return { en: `${link}. ${shows.en}.`, es: `${link}. ${shows.es}.` };
};

export const ABOUT = {
  id: 'about',
  /** The day the text last changed, YYYY-MM-DD. */
  updated: '2026-12-31',
  sources: [{ by: 'user', checked: '2026-12-27' }, { by: 'internal', checked: '2026-12-27' }],
  sections: [
    {
      id: 'the-guides',
      heading: { en: 'Why there are two guides', es: 'Por qué hay dos guías' },
      body: [{
        p: {
          en: `Sosúa and Cabarete are neighbors, but each has its own beaches, food and nights out. ${BRAND} tells you where to [eat](page:eat), where to hear [live music](page:live-music), [what to do](page:activities) and [how to get around](page:getting-around) here, and [${SISTER.name}](${SISTER.url.en}) does it there. You can read both for free, in English and Spanish.`,
          es: `Sosúa y Cabarete son vecinos, pero cada uno tiene sus playas, su comida y sus noches. ${BRAND} te cuenta dónde [comer](page:eat), dónde escuchar [música en vivo](page:live-music), [qué hacer](page:activities) y [cómo moverte](page:getting-around) aquí, y [${SISTER.name}](${SISTER.url.es}) lo hace allá. Puedes leer las dos gratis, en español y en inglés.`,
        },
      }],
    },
    {
      id: 'how-we-check',
      heading: { en: 'Where the facts come from', es: 'De dónde salen los datos' },
      body: [{
        list: [
          { en: 'Under the title of the guide’s pages you can read when their facts were last checked.',
            es: 'Bajo el título de las páginas de la guía puedes leer cuándo se revisaron sus datos por última vez.' },
          { en: 'Every [blog](page:blog) article ends with its sources.',
            es: 'Cada artículo del [blog](page:blog) termina con sus fuentes.' },
          { en: 'For the [restaurants](page:eat) we follow Restaurant Guru and local food guides.',
            es: 'Para los [restaurantes](page:eat) nos guiamos por Restaurant Guru y por guías gastronómicas locales.' },
          { en: 'Living here, we also add what we know ourselves, such as [which ATM charges cards from abroad the least](page:tips#atm-fee).',
            es: 'Como vivimos aquí, añadimos también lo que sabemos nosotros, como [qué cajero cobra menos](page:tips#atm-fee) a las tarjetas de otros países.' },
        ],
      }, {
        p: {
          en: 'Even so, hours and prices change: confirm them before you make a trip for them.',
          es: 'Aun así, los horarios y los precios cambian: confírmalos antes de hacer el viaje.',
        },
      }],
    },
    {
      id: 'photos',
      heading: { en: 'Real photos', es: 'Fotos reales' },
      body: [{
        p: {
          en: 'A photo of another town never stands in for Sosúa. If we do not have a real one yet, we put a drawing in its place.',
          es: 'Una foto de otro pueblo nunca hace de Sosúa. Si todavía no tenemos una real, ponemos un dibujo en su lugar.',
        },
      }],
    },
    {
      id: 'photo-credits',
      heading: { en: 'Photo credits', es: 'Créditos de las fotos' },
      body: [{
        p: {
          en: 'The authors of these photos share them under Creative Commons licenses, and we cropped them for the guide. Here are all of them, also the ones that turn up on the home page without a credit.',
          es: 'Los autores de estas fotos las comparten con licencias Creative Commons, y nosotros las recortamos para la guía. Aquí están todas, también las que salen en la portada sin crédito.',
        },
      }, { list: photoCredits().map(credit) }],
    },
    {
      id: 'partners',
      heading: { en: 'The companies we work with', es: 'Las empresas con las que trabajamos' },
      body: [{
        p: {
          en: '**We are partners of [SG Caribbean](https://caribbeansgtransferstours.com/)**, which offers transfers and tours, **and of [Pop Catamaran Tours](https://popcatamarantours.com/)**. We tell you so that you can decide knowing it. The private catamaran is booked on Pop Catamaran Tours’ website; for the other [excursions](page:excursions) in this guide, you write to us, by form, WhatsApp or email.',
          es: '**Estamos asociados a [SG Caribbean](https://caribbeansgtransferstours.com/es/)**, que ofrece traslados y tours, **y a [Pop Catamaran Tours](https://popcatamarantours.com/es/)**. Te lo contamos para que decidas sabiéndolo. El catamarán privado se reserva en la web de Pop Catamaran Tours; para las demás [excursiones](page:excursions) de esta guía nos escribes a nosotros, por formulario, WhatsApp o correo.',
        },
      }, {
        p: {
          en: 'You may also see [Google ads](page:privacy#ads), which help us keep the guide free.',
          es: 'También puedes ver [anuncios de Google](page:privacy#ads), que nos ayudan a que la guía siga siendo gratis.',
        },
      }],
    },
    {
      id: 'write-to-us',
      heading: { en: 'Talk to us', es: 'Habla con nosotros' },
      body: [{
        p: {
          en: `If something here is wrong or out of date, tell us and we will correct it. There is a [contact form](page:home#contact), and our email address is **${EMAIL}**.`,
          es: `Si algo está mal o se quedó viejo, avísanos y lo corregimos. Tienes un [formulario de contacto](page:home#contact), y nuestro correo es **${EMAIL}**.`,
        },
      }],
    },
  ],
};
