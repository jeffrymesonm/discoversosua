/**
 * schema.mjs — JSON-LD nodes of the pages (schema.org), joined into one @graph per page by the
 * layout. Built from src/data/, so they never say more than the pages. Excursions name no
 * provider; their offers point at the site that books each one.
 *
 * Every page is a WebPage (also an FAQPage when it has questions) that is part of the WebSite and
 * about Sosúa, the place, identified by its Wikipedia and Wikidata entries so search engines
 * and AI assistants tie the guide to the right town. Nodes point at each other with @id.
 */
import { absoluteUrl } from './seo.mjs';
import { imageSize } from './image-size.mjs';
import { checkedOn } from './freshness.mjs';
import { BRAND, LOGO, EMAIL, pagePath, pageTrail } from '../../src/site.mjs';
import { ui } from '../../src/i18n/ui.mjs';
import { pageName } from '../../src/i18n/page-name.mjs';
import { t } from '../../src/text.mjs';
import { media, shareImage } from '../../src/data/media.mjs';
import { SOSUA } from '../../src/data/place.mjs';
import { ALL_RESTAURANTS } from '../../src/data/restaurants.mjs';
import { VENUES } from '../../src/data/music.mjs';
import { SERVICES } from '../../src/data/services.mjs';
import { mapUrl } from '../../src/maps.mjs';
import { ACTIVITIES } from '../../src/data/activities.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { faqsOf } from '../../src/data/faq.mjs';
import { POSTS, postPageId } from '../../src/data/blog/index.mjs';
import { ownPageOf, activityPageId, excursionPageId } from '../../src/data/own-pages/index.mjs';

const CONTEXT = 'https://schema.org';

/** The publisher, the same in both languages. */
const ORGANIZATION_ID = absoluteUrl('/#organization');

/** Sosúa, the place, the same in both languages. */
const PLACE_ID = absoluteUrl('/#sosua');

const pageUrl = (pageId, lang) => absoluteUrl(pagePath(pageId, lang));
const websiteId = (lang) => `${pageUrl('home', lang)}#website`;
const address = { '@type': 'PostalAddress', addressLocality: SOSUA.name, addressRegion: SOSUA.province, addressCountry: SOSUA.country.code };

/** The address of a place: in Sosúa unless its entry names another town of the province. */
const addressOf = ({ town }) => (town ? { ...address, addressLocality: town } : address);

/**
 * The page's nodes as one JSON-LD document.
 * @param {object[]} nodes - Nodes without @context.
 * @returns {object} {"@context", "@graph"}.
 */
export function graph(nodes) {
  return { '@context': CONTEXT, '@graph': nodes };
}

/**
 * Home → page breadcrumb (just Home on the home page; Home → Blog → post on a post).
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {object} BreadcrumbList.
 */
export function breadcrumbNode(pageId, lang) {
  return {
    '@type': 'BreadcrumbList', '@id': `${pageUrl(pageId, lang)}#breadcrumb`,
    itemListElement: pageTrail(pageId).map((id, i) => ({ '@type': 'ListItem', position: i + 1, name: pageName(id, lang), item: pageUrl(id, lang) })),
  };
}

/**
 * The publisher of the guide.
 * @returns {object} Organization.
 */
export function organizationNode() {
  const logo = { '@type': 'ImageObject', url: absoluteUrl(`/${LOGO}`), ...imageSize(LOGO) };
  return { '@type': 'Organization', '@id': ORGANIZATION_ID, name: BRAND, url: absoluteUrl('/'), email: EMAIL, logo };
}

/**
 * The site itself, in one language.
 * @param {string} lang - Language code.
 * @returns {object} WebSite.
 */
export function websiteNode(lang) {
  return {
    '@type': 'WebSite', '@id': websiteId(lang), name: BRAND, url: pageUrl('home', lang), inLanguage: lang,
    description: ui('page.home.description', lang), publisher: { '@id': ORGANIZATION_ID }, about: { '@id': PLACE_ID },
  };
}

/**
 * Sosúa, the place. In full on the home page; elsewhere just enough to identify it.
 * @param {string} lang - Language code.
 * @param {{full?: boolean}} [options] - full: with description, coordinates, province and attractions.
 * @returns {object} City and TouristDestination.
 */
export function placeNode(lang, { full = false } = {}) {
  const base = { '@type': ['City', 'TouristDestination'], '@id': PLACE_ID, name: SOSUA.name, sameAs: SOSUA.sameAs };
  if (!full) return base;
  return {
    ...base,
    description: t(SOSUA.description, lang),
    geo: { '@type': 'GeoCoordinates', latitude: SOSUA.geo.latitude, longitude: SOSUA.geo.longitude },
    address,
    containedInPlace: {
      '@type': 'AdministrativeArea', name: SOSUA.province,
      containedInPlace: { '@type': 'Country', name: t(SOSUA.country.name, lang), identifier: SOSUA.country.code },
    },
    includesAttraction: SOSUA.attractions.map((a) => {
      const activity = ACTIVITIES.find((x) => x.id === a.activity);
      if (!activity) throw new Error(`place: no activity ${a.activity}`);
      return { '@type': 'TouristAttraction', name: t(a.name, lang), description: t(activity.body, lang), url: pageUrl(activityPageId(activity), lang) };
    }),
  };
}

/**
 * The page itself: what it is about, when its facts were checked, its photo, which parts read
 * well aloud and, when it has them, its questions and answers.
 * @param {{pageId: string, lang: string, title: string, description: string, image: string}} page -
 *   image: path of the page photo from the site root.
 * @returns {object} WebPage (and FAQPage).
 */
export function webPageNode({ pageId, lang, title, description, image }) {
  const url = pageUrl(pageId, lang);
  const { width, height } = imageSize(image);
  const faqs = faqsOf(pageId);
  const thing = thingNode(pageId, lang)?.['@id'];
  return {
    '@type': faqs.length ? ['WebPage', 'FAQPage'] : 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: lang,
    isPartOf: pageId === 'home' ? { '@id': websiteId(lang) } : { '@type': 'WebSite', '@id': websiteId(lang), name: BRAND, url: pageUrl('home', lang) },
    about: pageId === 'home' ? { '@id': PLACE_ID } : placeNode(lang),
    primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(`/${image}`), width, height, caption: t(media(image).shows, lang) },
    dateModified: checkedOn(pageId),
    breadcrumb: { '@id': `${url}#breadcrumb` },
    ...(thing ? { mainEntity: { '@id': thing } } : {}),
    speakable: { '@type': 'SpeakableSpecification', cssSelector: pageId === 'home' ? ['#hero-title', '.hero__text'] : ['.page-hero__title', '.page-hero__lead'] },
    ...(faqs.length ? {
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: t(f.question, lang), acceptedAnswer: { '@type': 'Answer', text: t(f.answer, lang) } })),
    } : {}),
  };
}

/**
 * The places to eat, the top 5 first, each pointing at its card on the page.
 * @param {string} lang - Language code.
 * @returns {object} ItemList of Restaurant.
 */
export function restaurantListNode(lang) {
  const url = pageUrl('eat', lang);
  return {
    '@type': 'ItemList', name: ui('page.eat.h1', lang),
    itemListElement: ALL_RESTAURANTS.map((r, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: { '@type': 'Restaurant', '@id': `${url}#${r.id}`, url: `${url}#${r.id}`, name: r.name, servesCuisine: t(r.cuisine, lang), description: t(r.why, lang), address, hasMap: mapUrl(r.map.query) },
    })),
  };
}

/**
 * The places with live music, each pointing at its card on the page.
 * @param {string} lang - Language code.
 * @returns {object} ItemList of bars, restaurants and hotels.
 */
export function venueListNode(lang) {
  const url = pageUrl('live-music', lang);
  return {
    '@type': 'ItemList', name: ui('music.venuesTitle', lang),
    itemListElement: VENUES.map((v, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: { '@type': v.type, '@id': `${url}#${v.id}`, url: `${url}#${v.id}`, name: v.name, description: t(v.description, lang), address, hasMap: mapUrl(v.map.query) },
    })),
  };
}

/**
 * The services that are one place (not the lists of dentists or banks), each pointing at its card.
 * @param {string} lang - Language code.
 * @returns {object} ItemList of hospitals, pharmacies, supermarkets...
 */
export function serviceListNode(lang) {
  const url = pageUrl('services', lang);
  return {
    '@type': 'ItemList', name: ui('page.services.h1', lang),
    itemListElement: SERVICES.filter((s) => s.type).map((s, i) => ({
      '@type': 'ListItem', position: i + 1,
      item: { '@type': s.type, '@id': `${url}#${s.id}`, url: `${url}#${s.id}`, name: t(s.name, lang), description: t(s.text, lang), address: addressOf(s), hasMap: mapUrl(s.map.query) },
    })),
  };
}

/**
 * What to do in the town and around it, in the order of the table of the activities page. Some are
 * places and others are things to do in the water or in the street, so each entry says only its name,
 * what it is and its page.
 * @param {string} lang - Language code.
 * @returns {object} ItemList.
 */
export function activityListNode(lang) {
  const listed = ACTIVITIES.filter((a) => a.glance);
  return {
    '@type': 'ItemList', name: ui('page.activities.h1', lang), numberOfItems: listed.length,
    itemListElement: listed.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: t(a.name, lang), description: t(a.body, lang), url: pageUrl(activityPageId(a), lang) })),
  };
}

/**
 * One excursion, with its price range in US dollars, at its own page.
 * @param {object} e - Excursion.
 * @param {string} lang - Language code.
 * @returns {object} TouristTrip.
 */
function tripNode(e, lang) {
  const url = pageUrl(excursionPageId(e), lang);
  const all = e.boats ? e.boats.map((b) => b.usd) : e.prices.flatMap((p) => (e.option ? [p.usd, p.optionUsd] : [p.usd]));
  return {
    '@type': 'TouristTrip', '@id': `${url}#trip`, url, name: t(e.name, lang), description: t(e.summary, lang), image: absoluteUrl(`/${e.photo.src}`),
    offers: { '@type': 'AggregateOffer', priceCurrency: 'USD', lowPrice: Math.min(...all), highPrice: Math.max(...all), offerCount: all.length, url: e.booking ? t(e.booking.url, lang) : `${pageUrl('excursions', lang)}#book` },
  };
}

/**
 * What the page of an excursion or an activity is about: the trip or, when the activity is a place,
 * the place. The other activities are things to do, so their page says it all.
 * @param {string} pageId - Page id.
 * @param {string} lang - Language code.
 * @returns {object|undefined} TouristTrip or place, or undefined for any other page.
 */
export function thingNode(pageId, lang) {
  const own = ownPageOf(pageId);
  if (own?.excursion) return tripNode(own.excursion, lang);
  if (!own?.place) return undefined;
  const url = pageUrl(pageId, lang);
  return {
    '@type': own.place, '@id': `${url}#place`, url, name: t(own.name, lang), description: t(own.activity.body, lang), image: absoluteUrl(`/${shareImage(own.photo)}`),
  };
}

/**
 * The five excursions with their price range in US dollars.
 * @param {string} lang - Language code.
 * @returns {object} ItemList of TouristTrip.
 */
export function excursionListNode(lang) {
  return {
    '@type': 'ItemList', name: ui('page.excursions.h1', lang),
    itemListElement: EXCURSIONS.map((e, i) => ({ '@type': 'ListItem', position: i + 1, item: tripNode(e, lang) })),
  };
}

/**
 * What a post says about itself wherever it is listed.
 * @param {object} post - Post.
 * @param {string} lang - Language code.
 * @returns {object} The start of a BlogPosting.
 */
function postingBase(post, lang) {
  const url = pageUrl(postPageId(post.id), lang);
  const photo = shareImage(post.photo);
  return {
    '@type': 'BlogPosting', '@id': `${url}#article`, url, headline: t(post.h1, lang), description: t(post.description, lang),
    image: { '@type': 'ImageObject', url: absoluteUrl(`/${photo}`), ...imageSize(photo) },
    datePublished: post.published, dateModified: checkedOn(postPageId(post.id)), inLanguage: lang,
    author: { '@id': ORGANIZATION_ID },
  };
}

/**
 * The blog, with its posts.
 * @param {string} lang - Language code.
 * @returns {object} Blog.
 */
export function blogNode(lang) {
  const url = pageUrl('blog', lang);
  return {
    '@type': 'Blog', '@id': `${url}#blog`, url, name: ui('page.blog.h1', lang), description: ui('page.blog.description', lang), inLanguage: lang,
    publisher: { '@id': ORGANIZATION_ID }, about: { '@id': PLACE_ID },
    blogPost: POSTS.map((post) => postingBase(post, lang)),
  };
}

/**
 * One post in full: its topic, its length, the page it is on and the sources it cites. The page adds
 * organizationNode(), which its author and publisher point at.
 * @param {object} post - Post.
 * @param {string} lang - Language code.
 * @param {number} wordCount - Words it has.
 * @returns {object} BlogPosting.
 */
export function blogPostingNode(post, lang, wordCount) {
  const url = pageUrl(postPageId(post.id), lang);
  return {
    ...postingBase(post, lang),
    abstract: t(post.answer, lang), articleSection: t(post.topic, lang), wordCount,
    publisher: { '@id': ORGANIZATION_ID }, mainEntityOfPage: { '@id': `${url}#webpage` },
    isPartOf: { '@type': 'Blog', '@id': `${pageUrl('blog', lang)}#blog`, name: ui('page.blog.h1', lang), url: pageUrl('blog', lang) },
    about: { '@id': PLACE_ID },
    citation: post.sources.filter((s) => s.url).map((s) => ({ '@type': 'CreativeWork', name: typeof s.name === 'string' ? s.name : t(s.name, lang), url: s.url })),
  };
}
