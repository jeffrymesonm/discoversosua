/**
 * feed.mjs — The RSS feed of the blog, one per language: feed readers, search engines and AI
 * assistants learn from it that there is a new post without crawling the site.
 */
import { esc, attr } from './html.mjs';
import { absoluteUrl } from './seo.mjs';
import { BRAND, DEFAULT_LANG, pagePath } from '../../src/site.mjs';
import { ui } from '../../src/i18n/ui.mjs';
import { t } from '../../src/text.mjs';
import { POSTS, postPageId } from '../../src/data/blog/index.mjs';

/**
 * File of the feed in one language, from the site root.
 * @param {string} lang - Language code.
 * @returns {string} "feed.xml" or "es/feed.xml".
 */
export function feedFile(lang) {
  return lang === DEFAULT_LANG ? 'feed.xml' : `${lang}/feed.xml`;
}

/**
 * The <link> that lets a browser or a reader find the feed from any page.
 * @param {string} lang - Language code.
 * @returns {string} The tag.
 */
export function feedLink(lang) {
  return `<link rel="alternate" type="application/rss+xml" title="${attr(`${BRAND}: ${ui('nav.blog', lang)}`)}" href="${attr(absoluteUrl(`/${feedFile(lang)}`))}">`;
}

/**
 * A YYYY-MM-DD day the way RSS writes dates.
 * @param {string} iso - Day.
 * @returns {string} E.g. "Tue, 22 Dec 2026 00:00:00 GMT".
 */
function rssDate(iso) {
  return new Date(`${iso}T00:00:00Z`).toUTCString();
}

/**
 * The feed in one language, newest post first.
 * @param {string} lang - Language code.
 * @returns {string} RSS 2.0 document.
 */
export function feedXml(lang) {
  const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));
  const items = posts.map((post) => {
    const url = absoluteUrl(pagePath(postPageId(post.id), lang));
    return `    <item>
      <title>${esc(t(post.h1, lang))}</title>
      <link>${esc(url)}</link>
      <guid isPermaLink="true">${esc(url)}</guid>
      <pubDate>${rssDate(post.published)}</pubDate>
      <category>${esc(t(post.topic, lang))}</category>
      <description>${esc(t(post.answer, lang))}</description>
    </item>`;
  });
  return ['<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    `    <title>${esc(ui('page.blog.title', lang))}</title>`,
    `    <link>${esc(absoluteUrl(pagePath('blog', lang)))}</link>`,
    `    <description>${esc(ui('page.blog.description', lang))}</description>`,
    `    <language>${lang}</language>`,
    `    <lastBuildDate>${rssDate(posts[0].published)}</lastBuildDate>`,
    `    <atom:link href="${attr(absoluteUrl(`/${feedFile(lang)}`))}" rel="self" type="application/rss+xml"/>`,
    ...items, '  </channel>', '</rss>', ''].join('\n');
}
