/**
 * site.mjs — The site map: languages, pages and the URLs and files each version lives at.
 *
 * English is served from the root and Spanish from /es/, with the same slugs in both languages.
 * Every page is a folder with an index.html, so URLs stay clean on GitHub Pages ("/eat/").
 * Blog posts live under /blog/, and the page of each excursion and activity under /excursions/ and
 * /activities/, each with a slug written in the language of the page, since the slug is part of what
 * people search for.
 */
import { POSTS, postPageId } from './data/blog/index.mjs';
import { OWN_PAGES } from './data/own-pages/index.mjs';

/**
 * Address the site is published at, without a final slash. The single place to change it: the
 * build also writes its domain to CNAME, the file GitHub Pages takes the custom domain from.
 */
export const ORIGIN = 'https://discoversosua.com';

/**
 * Path the site hangs from at an address: "/" on a domain, "/discoversosua/" on github.io.
 * @param {string} [origin] - Address of the site.
 * @returns {string} Path that starts and ends with "/".
 */
export function basePath(origin = ORIGIN) {
  return new URL(`${origin}/`).pathname;
}

/** Visible brand name. */
export const BRAND = 'Discover Sosúa';

/** The logo, from the site root: in the bar of every page and in the publisher's structured data. */
export const LOGO = 'assets/img/logo.webp';

/** Email address of the guide: its contact, with the forms and the WhatsApp of the excursions. */
export const EMAIL = 'discovercabaretesosua@gmail.com';

/**
 * WhatsApp of the user, who takes the bookings of every excursion but the catamaran (their decision,
 * 2026-12-31). The only one the site may link to: the build stops at any other.
 */
export const BOOKING_WHATSAPP = { number: '+1 809 994 0447', url: 'https://wa.me/18099940447' };

/**
 * Where the forms send what the visitor writes: the user's form at Formspree, which forwards it by
 * email. They are the booking one of the excursions and the popup that every email address opens. Both
 * guides use the same one; the subject says which guide it is from. The open form of the home page is
 * gone since 2027-01-01, because it brought only spam: so the popup keeps this address out of the page.
 */
export const CONTACT_FORM = 'https://formspree.io/f/xjyrjqko';

/**
 * Key of the site for IndexNow (tools/indexnow.mjs). It is public: the build publishes it as
 * <key>.txt, which is how the search engines know the notice comes from the site.
 */
export const INDEXNOW_KEY = '8d53c94e007d55e30b5c7137cc0ffad2';

/**
 * Google Analytics measurement ID of the site. It is public. assets/js/analytics.js loads it only for
 * visitors who accept the notice.
 */
export const ANALYTICS_ID = 'G-Q8R53G9GCM';

/**
 * Google AdSense publisher ID, the same for the user's three sites. It is public: every page carries
 * it in AdSense's tag (src/layout.mjs) and the build writes it to ads.txt.
 */
export const ADSENSE_CLIENT = 'ca-pub-2685050044287241';

/** AdSense's tag: the one script the pages load from another server (tools/lib/output-check.mjs). */
export const ADSENSE_SCRIPT = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

/** The sister guide, for the town next door: every page links to it, in the page's language. */
export const SISTER = {
  name: 'Discover Cabarete',
  url: { en: 'https://discovercabarete.com/', es: 'https://discovercabarete.com/es/' },
};

/** Site languages, default first. */
export const LANGS = ['en', 'es'];

/** Language served from the root and used for x-default. */
export const DEFAULT_LANG = 'en';

/** Open Graph locale of each language. */
export const LOCALES = { en: 'en_US', es: 'es_ES' };

/**
 * @typedef {'home'|'eat'|'live-music'|'activities'|'excursions'|'getting-around'|'services'|'tips'|'blog'|'about'|'privacy'} PageId
 * @typedef {{id: PageId, slug: string | {en: string, es: string}}} PageDef
 */

/** @type {PageDef[]} Pages of the menu, in navigation order. */
export const PAGES = [
  { id: 'home', slug: '' },
  { id: 'eat', slug: 'eat' },
  { id: 'live-music', slug: 'live-music' },
  { id: 'activities', slug: 'activities' },
  { id: 'excursions', slug: 'excursions' },
  { id: 'getting-around', slug: 'getting-around' },
  { id: 'services', slug: 'health-and-services' },
  { id: 'tips', slug: 'tips' },
  { id: 'blog', slug: 'blog' },
];

/** @type {PageDef[]} Pages every site has to have, linked from the footer and left out of the menu. */
export const LEGAL_PAGES = [{ id: 'about', slug: 'about' }, { id: 'privacy', slug: 'privacy' }];

/**
 * A page under another one, e.g. "blog/history": the slug of the parent, the same in both languages,
 * and its own.
 * @param {string} id - Page id.
 * @param {{en: string, es: string}} slug - Its own slug.
 * @returns {PageDef} The page.
 */
function childPage(id, slug) {
  const parent = id.split('/')[0];
  return { id, slug: { en: `${parent}/${slug.en}`, es: `${parent}/${slug.es}` } };
}

/** @type {PageDef[]} Every page the build writes: those of the menu, the blog posts, the page of each
 *   excursion and activity, and the legal pages. */
export const SITE_PAGES = [
  ...PAGES,
  ...POSTS.map((post) => childPage(postPageId(post.id), post.slug)),
  ...OWN_PAGES.map((page) => childPage(page.id, page.slug)),
  ...LEGAL_PAGES,
];

/**
 * The pages above one page and the page itself, from the home page down.
 * @param {PageId} id - Page id.
 * @returns {PageId[]} E.g. ['home'], ['home', 'eat'] or ['home', 'blog', 'blog/history'].
 */
export function pageTrail(id) {
  if (id === 'home') return ['home'];
  return id.includes('/') ? ['home', id.split('/')[0], id] : ['home', id];
}

/**
 * Folder segments of one version of a page, from the site root.
 * @param {PageId} id - Page id.
 * @param {string} lang - Language code.
 * @returns {string[]} Segments, e.g. ['es', 'eat'], or [] for the English home.
 * @throws {Error} For an unknown page or language.
 */
function segments(id, lang) {
  const page = SITE_PAGES.find((p) => p.id === id);
  if (!page) throw new Error(`Unknown page: ${id}`);
  if (!LANGS.includes(lang)) throw new Error(`Unknown language: ${lang}`);
  const parts = lang === DEFAULT_LANG ? [] : [lang];
  const slug = typeof page.slug === 'string' ? page.slug : page.slug[lang];
  if (slug) parts.push(...slug.split('/'));
  return parts;
}

/**
 * URL path of one version of a page.
 * @param {PageId} id - Page id.
 * @param {string} lang - Language code.
 * @returns {string} Path that starts and ends with "/", e.g. "/es/eat/".
 */
export function pagePath(id, lang) {
  const parts = segments(id, lang);
  return parts.length ? `/${parts.join('/')}/` : '/';
}

/**
 * File the build writes for one version of a page, relative to the output folder.
 * @param {PageId} id - Page id.
 * @param {string} lang - Language code.
 * @returns {string} E.g. "es/eat/index.html".
 */
export function pageFile(id, lang) {
  return [...segments(id, lang), 'index.html'].join('/');
}

/**
 * Relative path from one version of a page back to the site root.
 * @param {PageId} id - Page id.
 * @param {string} lang - Language code.
 * @returns {string} "", "../", "../../" or, for a Spanish post, "../../../".
 */
export function rootPrefix(id, lang) {
  return '../'.repeat(segments(id, lang).length);
}

/**
 * Relative link from one version of a page to another.
 * @param {PageId} fromId - Page the link is on.
 * @param {string} fromLang - Language of that page.
 * @param {PageId} toId - Target page.
 * @param {string} toLang - Target language.
 * @returns {string} Relative URL ending in "/", or "./" for the same folder.
 */
export function relativeHref(fromId, fromLang, toId, toLang) {
  const from = segments(fromId, fromLang);
  const target = segments(toId, toLang);
  let common = 0;
  while (common < from.length && common < target.length && from[common] === target[common]) common += 1;
  const href = '../'.repeat(from.length - common) + target.slice(common).map((part) => `${part}/`).join('');
  return href || './';
}
