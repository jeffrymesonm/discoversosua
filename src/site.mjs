/**
 * site.mjs — The site map: languages, pages and the URLs and files each version lives at.
 *
 * English is served from the root and Spanish from /es/, with the same slugs in both languages.
 * Every page is a folder with an index.html, so URLs stay clean on GitHub Pages ("/eat/").
 */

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

/** Email address of the guide, the only contact the site gives. */
export const EMAIL = 'discovercabaretesosua@gmail.com';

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
 * @typedef {'home'|'eat'|'live-music'|'activities'|'excursions'|'getting-around'|'tips'} PageId
 * @typedef {{id: PageId, slug: string}} PageDef
 */

/** @type {PageDef[]} Pages in navigation order. */
export const PAGES = [
  { id: 'home', slug: '' },
  { id: 'eat', slug: 'eat' },
  { id: 'live-music', slug: 'live-music' },
  { id: 'activities', slug: 'activities' },
  { id: 'excursions', slug: 'excursions' },
  { id: 'getting-around', slug: 'getting-around' },
  { id: 'tips', slug: 'tips' },
];

/**
 * Folder segments of one version of a page, from the site root.
 * @param {PageId} id - Page id.
 * @param {string} lang - Language code.
 * @returns {string[]} Segments, e.g. ['es', 'eat'], or [] for the English home.
 * @throws {Error} For an unknown page or language.
 */
function segments(id, lang) {
  const page = PAGES.find((p) => p.id === id);
  if (!page) throw new Error(`Unknown page: ${id}`);
  if (!LANGS.includes(lang)) throw new Error(`Unknown language: ${lang}`);
  const parts = lang === DEFAULT_LANG ? [] : [lang];
  if (page.slug) parts.push(page.slug);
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
 * @returns {string} "", "../" or "../../".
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
