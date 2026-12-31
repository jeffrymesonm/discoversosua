/**
 * output-check.mjs — Last line of defence before the build writes anything: every generated HTML
 * page is checked for the rules of the spec, and one problem stops the whole build.
 *
 * - exactly one <h1>; <meta charset> within the first 1024 bytes;
 * - no contact links other than the site's own email address and the WhatsApp of the excursions
 *   (BOOKING_WHATSAPP), no template names;
 * - nothing loaded from another server (scripts, styles, fonts, images, video, frames), except
 *   AdSense's tag with the site's own publisher ID (ADSENSE_SCRIPT);
 * - no form that sends what the visitor writes anywhere but to the site's own (CONTACT_FORM);
 * - every local link and file exists;
 * - no id is used twice (anchors and aria references must be unique), and every JSON-LD block is
 *   valid JSON (a broken one is dropped whole by search engines).
 */
import path from 'node:path';
import { EMAIL, ADSENSE_SCRIPT, BOOKING_WHATSAPP, CONTACT_FORM } from '../../src/site.mjs';

const FORBIDDEN = [
  [/\btel:/i, 'a tel: link'],
  // It may carry the message already begun.
  [new RegExp(`wa\\.me(?!${BOOKING_WHATSAPP.url.split('wa.me')[1]}["?])`, 'i'), 'a WhatsApp link other than that of the excursions'],
  [new RegExp(`mailto:(?!${EMAIL.replace(/\./g, '\\.')}")`, 'i'), 'a mailto: link to another address'],
  [/Casa Canela/i, 'a template name'],
  [/V[ée]rtice/i, 'a template name'],
];

const REMOTE = /^(https?:)?\/\//i;

/** The one file a page may load from another server, and the tag that may load it. */
const ALLOWED_REMOTE = { url: ADSENSE_SCRIPT, tag: 'script' };

/** Every attribute of one tag, by name (lower case). */
function attributes(tag) {
  const out = {};
  for (const m of tag.matchAll(/\s([a-zA-Z:-]+)(?:="([^"]*)")?/g)) out[m[1].toLowerCase()] = m[2] === undefined ? '' : m[2];
  return out;
}

/**
 * Resolves a local URL found in a page to a path from the output root.
 * @param {string} file - The page, from the output root (e.g. "es/eat/index.html").
 * @param {string} url - The href/src value.
 * @returns {string|null} Repo-relative path, or null when the URL is not a local file.
 */
function localTarget(file, url) {
  if (!url || url.startsWith('#') || REMOTE.test(url) || /^[a-z]+:/i.test(url)) return null;
  const clean = url.split('#')[0].split('?')[0];
  if (!clean) return null;
  const joined = clean.startsWith('/') ? clean.slice(1) : path.posix.join(path.posix.dirname(file), clean);
  const normal = path.posix.normalize(joined);
  return normal.endsWith('/') || normal === '.' ? path.posix.join(normal, 'index.html') : normal;
}

/**
 * Checks one generated page.
 * @param {string} file - Page path from the output root.
 * @param {string} html - The page.
 * @param {(relPath: string) => boolean} exists - Whether a path from the output root exists.
 * @returns {string[]} One message per problem; empty when the page is fine.
 */
export function checkOutput(file, html, exists) {
  const problems = [];
  const h1s = (html.match(/<h1\b/gi) || []).length;
  if (h1s !== 1) problems.push(`${file}: ${h1s} <h1> elements (needs exactly 1)`);
  const charset = html.indexOf('<meta charset');
  if (charset < 0 || charset > 1024) problems.push(`${file}: <meta charset> missing or after byte 1024`);
  for (const [pattern, what] of FORBIDDEN) if (pattern.test(html)) problems.push(`${file}: contains ${what}`);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  for (const id of new Set(ids.filter((id, i) => ids.indexOf(id) !== i))) problems.push(`${file}: id "${id}" is used more than once`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (error) { problems.push(`${file}: JSON-LD is not valid JSON (${error.message})`); }
  }

  for (const [, action] of html.matchAll(/\s(?:form)?action="([^"]*)"/gi)) {
    if (action !== CONTACT_FORM) problems.push(`${file}: a form sends to ${action}`);
  }

  for (const m of html.matchAll(/<(script|link|img|source|video|iframe|audio|a)\b[^>]*>/gi)) {
    const tag = m[1].toLowerCase();
    const a = attributes(m[0]);
    const loads = [];
    if (tag === 'link') {
      if (/\b(stylesheet|preload|icon|modulepreload|apple-touch-icon)\b/i.test(a.rel || '')) loads.push(a.href);
    } else if (tag === 'video') loads.push(a.poster, a.src);
    else if (tag !== 'a') loads.push(a.src, a.srcset && a.srcset.split(/\s+/)[0]);
    for (const url of loads.filter(Boolean)) {
      if (REMOTE.test(url) && !(tag === ALLOWED_REMOTE.tag && url === ALLOWED_REMOTE.url)) problems.push(`${file}: <${tag}> loads ${url} from another server`);
    }
    const linked = tag === 'a' ? [a.href] : tag === 'link' && !/\b(canonical|alternate)\b/i.test(a.rel || '') ? [a.href] : loads;
    for (const url of linked.filter(Boolean)) {
      const target = localTarget(file, url);
      if (target && !exists(target)) problems.push(`${file}: ${url} points to a missing file (${target})`);
    }
  }
  return problems;
}
