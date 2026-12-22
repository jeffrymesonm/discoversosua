/**
 * seo.mjs — SEO outputs of the build: <head> tags with hreflang alternates, sitemap.xml (with
 * <lastmod>) and the JSON-LD <script> tag. Adapted from popcatamarantours/tools/lib/seo.mjs for this site's page map.
 * Every version of a page lists all the others and x-default (English), so the annotations are
 * always reciprocal.
 */
import { attr } from './html.mjs';
import { checkedOn } from './freshness.mjs';
import { ORIGIN, SITE_PAGES, LANGS, DEFAULT_LANG, LOCALES, pagePath } from '../../src/site.mjs';

/**
 * Absolute URL of a site path.
 * @param {string} urlPath - Path that starts with "/".
 * @returns {string} Absolute URL.
 */
export function absoluteUrl(urlPath) {
  return ORIGIN.replace(/\/+$/, '') + urlPath;
}

/**
 * hreflang alternates of a page: every language, then x-default.
 * @param {string} pageId - Page id.
 * @returns {Array<{hreflang: string, href: string}>} Alternates.
 */
function alternates(pageId) {
  return LANGS.map((lang) => ({ hreflang: lang, href: absoluteUrl(pagePath(pageId, lang)) }))
    .concat({ hreflang: 'x-default', href: absoluteUrl(pagePath(pageId, DEFAULT_LANG)) });
}

/**
 * <head> tags for one version of a page: canonical, hreflang alternates, og:url and og:locale.
 * @param {{pageId: string, lang: string}} input
 * @returns {string} Tags, one per line.
 */
export function seoHeadTags({ pageId, lang }) {
  const url = absoluteUrl(pagePath(pageId, lang));
  const lines = [`<link rel="canonical" href="${attr(url)}">`];
  for (const { hreflang, href } of alternates(pageId)) lines.push(`<link rel="alternate" hreflang="${hreflang}" href="${attr(href)}">`);
  lines.push(`<meta property="og:url" content="${attr(url)}">`);
  lines.push(`<meta property="og:locale" content="${LOCALES[lang]}">`);
  for (const other of LANGS) if (other !== lang) lines.push(`<meta property="og:locale:alternate" content="${LOCALES[other]}">`);
  return lines.join('\n  ');
}

/**
 * sitemap.xml with one <url> per page version, each listing all versions and x-default, and the
 * day the page's facts were last checked as <lastmod>.
 * @returns {string} XML document.
 */
export function sitemapXml() {
  const urls = SITE_PAGES.flatMap((page) => {
    const links = alternates(page.id)
      .map(({ hreflang, href }) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${attr(href)}"/>`).join('\n');
    const lastmod = `    <lastmod>${checkedOn(page.id)}</lastmod>`;
    return LANGS.map((lang) => `  <url>\n    <loc>${attr(absoluteUrl(pagePath(page.id, lang)))}</loc>\n${lastmod}\n${links}\n  </url>`);
  });
  return ['<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls, '</urlset>', ''].join('\n');
}

/**
 * JSON-LD <script> tag. "<" is written as \u003c so no string inside can close the tag early.
 * @param {object} graph - JSON-LD object.
 * @returns {string} The script tag.
 */
export function jsonLdScript(graph) {
  return `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, '\\u003c')}</script>`;
}
