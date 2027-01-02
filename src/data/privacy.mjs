/**
 * privacy.mjs — The privacy policy, in the blocks and the markup of the blog posts (rich-text.mjs).
 *
 * It says what the site does today, plus the advertising statements Google requires of a site with
 * AdSense. Change it, and `updated`, before the site starts doing something else with data: another
 * field in one of the forms, more statistics than assets/js/analytics.js, another ad network, something
 * new kept in the browser (a test looks for the last one).
 */
import { ANALYTICS_ID, BRAND, EMAIL, SISTER } from '../site.mjs';

/** The town of this guide. */
const TOWN = 'Sosúa';

/** What the home page's opening keeps in the browser (assets/js/intro-gate.js). */
const INTRO_KEY = 'ds-intro-seen';

/** The answer about statistics (assets/js/analytics.js), and the cookies of Google Analytics. */
const STATISTICS_KEY = 'ds-statistics';
const STATISTICS_COOKIES = ['_ga', ANALYTICS_ID.replace('G-', '_ga_')];

export const PRIVACY = {
  id: 'privacy',
  /** The day the text last changed, YYYY-MM-DD. */
  updated: '2027-01-01',
  sources: [
    { by: 'internal', checked: '2027-01-01' },
    { url: 'https://formspree.io/legal/privacy-policy/', checked: '2026-12-27' },
    { url: 'https://support.google.com/adsense/answer/1348695', checked: '2026-12-23' },
    { url: 'https://support.google.com/analytics/answer/11397207', checked: '2026-12-23' },
    { url: 'https://support.google.com/analytics/answer/12017362', checked: '2026-12-23' },
    { url: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages', checked: '2026-12-23' },
  ],
  sections: [
    {
      id: 'in-short',
      heading: { en: 'In short', es: 'En corto' },
      body: [{
        list: [
          { en: 'You do not need an account. Only the form to write to us and the one to book an excursion ask for your name and email, so that we can answer you.',
            es: 'No necesitas una cuenta. Solo el formulario para escribirnos y el de reservar una excursión te piden tu nombre y tu correo, para poder responderte.' },
          { en: 'We count visits with Google Analytics, which uses cookies, only if you accept it.',
            es: 'Contamos las visitas con Google Analytics, que usa cookies, solo si lo aceptas.' },
          { en: 'The guide may show Google ads, which use cookies. You can turn off personalized ads.',
            es: 'La guía puede mostrar anuncios de Google, que usan cookies. Puedes desactivar los anuncios personalizados.' },
          { en: 'The buttons for maps, WhatsApp and some bookings open other websites, each with its own privacy rules.',
            es: 'Los botones de mapas, de WhatsApp y de algunas reservas abren otras webs, cada una con sus propias reglas de privacidad.' },
        ],
      }],
    },
    {
      id: 'who-we-are',
      heading: { en: 'Who we are', es: 'Quiénes somos' },
      body: [{
        p: {
          en: `${BRAND} is a visitor’s guide to ${TOWN}, Dominican Republic, made together with its sister guide, [${SISTER.name}](${SISTER.url.en}). In this policy, “we” means the [people who make both guides](page:about). If you have a question about your data, write to [${EMAIL}](email).`,
          es: `${BRAND} es una guía de ${TOWN}, República Dominicana, hecha junto con su guía hermana, [${SISTER.name}](${SISTER.url.es}). En esta política, «nosotros» somos [quienes hacemos las dos guías](page:about). Si tienes una pregunta sobre tus datos, escribe a [${EMAIL}](email).`,
        },
      }],
    },
    {
      id: 'data-we-receive',
      heading: { en: 'The data we receive', es: 'Los datos que nos llegan' },
      body: [
        { p: {
          en: 'The guide has no accounts or comments, so reading it does not tell us who you are. Apart from the [visit statistics](page:privacy#visit-statistics), we only receive data from you if you write to us, by email, by WhatsApp, with the form that opens when you press our email address or with the one to [book an excursion](page:excursions#book): your email address, your name if you give it, and what you tell us. If you ask for an excursion, that includes which one, the day and how many people; if you write by WhatsApp, your phone number. We use it only to help you with what you ask, and we do not sell it.',
          es: 'La guía no tiene cuentas ni comentarios, así que leerla no nos dice quién eres. Aparte de las [estadísticas de visitas](page:privacy#visit-statistics), solo nos llegan datos tuyos si nos escribes, por correo, por WhatsApp, con el formulario que se abre al pulsar nuestro correo o con el de [reservar una excursión](page:excursions#book): tu dirección de correo, tu nombre si lo pones y lo que nos cuentes. Si pides una excursión, eso incluye cuál, el día y cuántas personas; si escribes por WhatsApp, tu número de teléfono. Los usamos solo para ayudarte con lo que pides, y no los vendemos.',
        } },
        { p: {
          en: 'Both forms work with Formspree, a service from another company that receives what you write, forwards it to our mailbox and keeps a copy under [its privacy policy](https://formspree.io/legal/privacy-policy/). Your browser sends nothing to Formspree until you press the button.',
          es: 'Los dos formularios funcionan con Formspree, un servicio de otra empresa que recibe lo que escribes, lo reenvía a nuestro correo y guarda una copia según [su política de privacidad](https://formspree.io/legal/privacy-policy/) (en inglés). Tu navegador no envía nada a Formspree hasta que pulsas el botón.',
        } },
        { p: {
          en: 'Our mailbox is a Gmail account, so Google stores those emails under [its own privacy policy](https://policies.google.com/privacy). WhatsApp messages go through WhatsApp, which has [its own too](https://www.whatsapp.com/legal/privacy-policy).',
          es: 'Nuestro correo es una cuenta de Gmail, así que Google guarda esos mensajes según [su propia política de privacidad](https://policies.google.com/privacy). Los de WhatsApp pasan por WhatsApp, que tiene [la suya](https://www.whatsapp.com/legal/privacy-policy).',
        } },
      ],
    },
    {
      id: 'on-your-device',
      heading: { en: 'What is kept on your device', es: 'Lo que se guarda en tu dispositivo' },
      body: [{
        p: {
          en: `When you answer the notice about statistics, your browser keeps your answer in a mark called **${STATISTICS_KEY}**, so that we do not ask you on every page. It is not a cookie, it is never sent to us, and it stays until you delete the data of this website in your browser. If you accept, the cookies described in the next section are kept too.`,
          es: `Cuando respondes al aviso de estadísticas, tu navegador guarda tu respuesta en una marca llamada **${STATISTICS_KEY}**, para no preguntarte en cada página. No es una cookie, nunca nos llega, y se queda hasta que borres los datos de esta web en tu navegador. Si aceptas, se guardan también las cookies que explica la sección siguiente.`,
        },
      }, {
        p: {
          en: `When you open the guide, your browser keeps a mark called **${INTRO_KEY}**, so that the opening of the home page plays only once. It is not a cookie, it says nothing about you, it is never sent to us, and your browser deletes it when you close the tab.`,
          es: `Cuando abres la guía, tu navegador guarda una marca llamada **${INTRO_KEY}**, para que la animación de entrada de la página de inicio salga una sola vez. No es una cookie, no dice nada de ti, nunca nos llega, y tu navegador la borra cuando cierras la pestaña.`,
        },
      }],
    },
    {
      id: 'visit-statistics',
      heading: { en: 'Visit statistics', es: 'Estadísticas de visitas' },
      body: [
        { p: {
          en: 'We would like to know how many people read the guide and which pages are useful to them. For that we use Google Analytics, a service from Google, and a notice asks for your permission first. Until you accept, your browser requests nothing from Google Analytics. If you say no, the guide works just the same.',
          es: 'Nos gustaría saber cuántas personas leen la guía y qué páginas les sirven. Para eso usamos Google Analytics, un servicio de Google, y antes un aviso te pide permiso. Hasta que aceptas, tu navegador no pide nada a Google Analytics. Si dices que no, la guía funciona igual.',
        } },
        { p: { en: 'If you accept, this is what happens:', es: 'Si aceptas, pasa esto:' } },
        { list: [
          { en: `Your browser keeps two cookies, **${STATISTICS_COOKIES[0]}** and **${STATISTICS_COOKIES[1]}**, for up to two years. They hold a random number that tells one browser from another, not your name.`,
            es: `Tu navegador guarda dos cookies, **${STATISTICS_COOKIES[0]}** y **${STATISTICS_COOKIES[1]}**, hasta dos años. Llevan un número al azar que distingue un navegador de otro, no tu nombre.` },
          { en: 'Google receives the pages you open, how far you read, the links you follow to other websites, whether you use the forms (not what you write in them), the website you came from, your approximate location (such as the city) and the kind of device and browser you use.',
            es: 'Google recibe las páginas que abres, hasta dónde lees, los enlaces a otras webs que sigues, si usas los formularios (no lo que escribes en ellos), la web de la que vienes, tu ubicación aproximada (como la ciudad) y el tipo de dispositivo y de navegador que usas.' },
          { en: 'We see those data as totals and use them only to improve the guide. We have turned off their use for ads.',
            es: 'Nosotros vemos esos datos como totales y los usamos solo para mejorar la guía. Hemos desactivado su uso para anuncios.' },
          { en: 'Google says that Google Analytics [does not store the IP addresses](https://support.google.com/analytics/answer/12017362) of visitors from the European Union, the United Kingdom or Switzerland.',
            es: 'Google dice que Google Analytics [no guarda las direcciones IP](https://support.google.com/analytics/answer/12017362) de quienes visitan desde la Unión Europea, el Reino Unido o Suiza.' },
        ] },
        { p: {
          en: 'You can change your answer at any time with the **Cookie settings** button at the foot of every page. If you change it to no, the statistics stop and we delete those two cookies.',
          es: 'Puedes cambiar tu respuesta cuando quieras con el botón **Opciones de cookies**, al pie de cada página. Si la cambias a no, las estadísticas se detienen y borramos esas dos cookies.',
        } },
      ],
    },
    {
      id: 'ads',
      heading: { en: 'Google ads', es: 'Anuncios de Google' },
      body: [
        { p: {
          en: 'To keep the guide free, its pages may show ads from Google AdSense. This is what happens when they do:',
          es: 'Para que la guía siga siendo gratis, sus páginas pueden mostrar anuncios de Google AdSense. Cuando los muestran, pasa esto:',
        } },
        { list: [
          { en: 'Third-party vendors, including Google, use cookies to show ads based on your previous visits to this website or to other websites.',
            es: 'Otras empresas, incluida Google, usan cookies para mostrar anuncios según tus visitas anteriores a esta web o a otras.' },
          { en: 'Google’s advertising cookies let Google and its partners show you ads based on your visits to this website and to other sites on the Internet.',
            es: 'Las cookies de publicidad de Google permiten que Google y sus socios te muestren anuncios según tus visitas a esta web y a otros sitios de Internet.' },
          { en: 'You can turn off personalized ads in [Google’s Ads Settings](https://adssettings.google.com). To turn off the cookies other companies use for personalized ads, go to [aboutads.info](https://www.aboutads.info/choices/) or, in Europe, to [youronlinechoices.eu](https://www.youronlinechoices.eu).',
            es: 'Puedes desactivar los anuncios personalizados en la [configuración de anuncios de Google](https://adssettings.google.com). Para desactivar las cookies que usan otras empresas en los anuncios personalizados, entra a [aboutads.info](https://www.aboutads.info/choices/) o, en Europa, a [youronlinechoices.eu](https://www.youronlinechoices.eu).' },
          { en: 'Google explains [how it uses data from the sites that use its services](https://policies.google.com/technologies/partner-sites) and lists [the ad companies it works with](https://support.google.com/adsense/answer/9012903).',
            es: 'Google explica [cómo usa los datos de los sitios que usan sus servicios](https://policies.google.com/technologies/partner-sites) y publica la lista de [las empresas de publicidad con las que trabaja](https://support.google.com/adsense/answer/9012903).' },
        ] },
        { p: {
          en: 'If you visit from the European Economic Area, the United Kingdom or Switzerland, a message from Google will ask for your permission before any advertising cookie is used, and you will be able to change your answer at any time.',
          es: 'Si nos visitas desde el Espacio Económico Europeo, el Reino Unido o Suiza, un aviso de Google te pedirá permiso antes de usar cookies de publicidad, y podrás cambiar tu respuesta cuando quieras.',
        } },
      ],
    },
    {
      id: 'other-websites',
      heading: { en: 'Links to other websites', es: 'Enlaces a otras webs' },
      body: [{
        p: {
          en: 'The map buttons open Google Maps, the WhatsApp buttons open WhatsApp, and the buttons to book on another website open the one they name, which takes the reservation. Those websites receive nothing from you until you open the link. From then on their own privacy policies apply, also to the data you give them to book or to pay.',
          es: 'Los botones de mapa abren Google Maps, los de WhatsApp abren WhatsApp, y los de reservar en otra web abren la que nombra el botón, que es la que toma la reserva. Esas webs no reciben nada tuyo hasta que abres el enlace. Desde ese momento se aplican sus propias políticas de privacidad, también a los datos que les des para reservar o pagar.',
        },
      }],
    },
    {
      id: 'hosting',
      heading: { en: 'Where the guide is hosted', es: 'Dónde está alojada la guía' },
      body: [{
        p: {
          en: 'The guide is published on GitHub Pages. GitHub records the IP address of every visit for security, as its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) explains. The fonts, photos and videos of the guide come from this same website, not from other companies.',
          es: 'La guía está publicada en GitHub Pages. GitHub registra la dirección IP de cada visita por seguridad, como explica su [declaración de privacidad](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) (en inglés). Las letras, las fotos y los videos de la guía salen de esta misma web, no de otras empresas.',
        },
      }],
    },
    {
      id: 'children',
      heading: { en: 'Children', es: 'Menores de edad' },
      body: [{
        p: {
          en: 'The guide is written for adults who are planning a trip, not for children under 13, and we do not knowingly receive their data. If you think a child has written to us, tell us and we will delete the message.',
          es: 'La guía está escrita para personas adultas que planean un viaje, no para menores de 13 años, y no recibimos a sabiendas datos suyos. Si crees que un menor nos escribió, avísanos y borramos el mensaje.',
        },
      }],
    },
    {
      id: 'your-rights',
      heading: { en: 'Your rights', es: 'Tus derechos' },
      body: [{
        p: {
          en: `You can ask us what data of yours we have, and ask us to correct it or delete it, by writing to [${EMAIL}](email). If you have never written to us, we have none that carries your name. Data protection laws give you these rights in many countries, such as Law 172-13 in the Dominican Republic and the GDPR in the European Union.`,
          es: `Puedes preguntarnos qué datos tuyos tenemos, y pedirnos que los corrijamos o los borremos, escribiendo a [${EMAIL}](email). Si nunca nos has escrito, no tenemos ninguno que lleve tu nombre. Estos derechos los dan las leyes de protección de datos de muchos países, como la Ley 172-13 en la República Dominicana y el RGPD en la Unión Europea.`,
        },
      }],
    },
    {
      id: 'changes',
      heading: { en: 'Changes to this policy', es: 'Cambios a esta política' },
      body: [{
        p: {
          en: 'If the guide starts to do something else with data, such as asking for more in a form, we will change this page first, along with the date at the top.',
          es: 'Si la guía empieza a hacer algo más con los datos, como pedir más en un formulario, primero cambiaremos esta página y la fecha de arriba.',
        },
      }],
    },
  ],
};
