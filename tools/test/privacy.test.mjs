import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from '../build.mjs';
import { ROOT } from '../lib/image-size.mjs';
import { checkedOn } from '../lib/freshness.mjs';
import { PAGES, SITE_PAGES, LANGS, BRAND, EMAIL, ORIGIN, ANALYTICS_ID, pageFile, pagePath, relativeHref } from '../../src/site.mjs';

let outDir;
const read = (rel) => fs.readFileSync(path.join(outDir, rel), 'utf8');
const page = (id, lang) => read(pageFile(id, lang));
const mainOf = (html) => html.match(/<main[\s\S]*<\/main>/)[0];

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'privacy-build-'));
  build({ root: ROOT, outDir });
});

test('the privacy policy has its own address in each language', () => {
  assert.equal(pagePath('privacy', 'en'), '/privacy/');
  assert.equal(pagePath('privacy', 'es'), '/es/privacy/');
  assert.match(page('privacy', 'en'), /<h1[^>]*>Privacy policy<\/h1>/);
  assert.match(page('privacy', 'es'), /<h1[^>]*>Política de privacidad<\/h1>/);
  for (const lang of LANGS) assert.ok(read('sitemap.xml').includes(`<loc>${ORIGIN}${pagePath('privacy', lang)}</loc>`), lang);
});

test('the footer of every page leads to the policy, and the menu does not', () => {
  assert.ok(!PAGES.some((p) => p.id === 'privacy'));
  const label = { en: 'Privacy policy', es: 'Política de privacidad' };
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const html = page(p.id, lang);
    const footer = html.slice(html.indexOf('<footer'));
    const link = footer.match(new RegExp(`<a class="footer-link" href="([^"]*)">(?:(?!</a>)[\\s\\S])*<span>${label[lang]}</span></a>`));
    assert.equal(link?.[1], relativeHref(p.id, lang, 'privacy', lang), `${p.id}/${lang}`);
  }
});

test('the policy says what Google requires of a site with AdSense', () => {
  // https://support.google.com/adsense/answer/1348695
  const required = {
    en: [/Third-party vendors, including Google, use cookies/, /previous visits to this website or to other websites/, /Google and its partners/],
    es: [/Otras empresas, incluida Google, usan cookies/, /visitas anteriores a esta web o a otras/, /Google y sus socios/],
  };
  for (const lang of LANGS) {
    const main = mainOf(page('privacy', lang));
    for (const statement of required[lang]) assert.match(main, statement, `${lang}: ${statement}`);
    for (const url of ['https://adssettings.google.com', 'https://www.aboutads.info/choices/', 'https://policies.google.com/technologies/partner-sites']) assert.ok(main.includes(`href="${url}"`), `${lang}: ${url}`);
  }
});

test('the policy names the guide and where to write about your data', () => {
  for (const lang of LANGS) {
    const main = mainOf(page('privacy', lang));
    assert.ok(main.includes(BRAND) && main.includes(EMAIL), lang);
  }
});

test('the policy names everything the site keeps in the browser, and only the statistics use cookies', () => {
  const files = fs.readdirSync(path.join(ROOT, 'assets/js'));
  const scripts = files.map((f) => fs.readFileSync(path.join(ROOT, 'assets/js', f), 'utf8'));
  const code = [...scripts, ...SITE_PAGES.map((p) => page(p.id, 'en'))].join('\n');
  const keys = new Set([...code.matchAll(/(?:STORAGE_KEY = |Storage\.setItem\()'([^']+)'/g)].map((m) => m[1]));
  assert.ok(keys.has('ds-intro-seen') && keys.has('ds-statistics'));
  for (const key of keys) for (const lang of LANGS) assert.ok(mainOf(page('privacy', lang)).includes(key), `${lang}: ${key}`);
  for (const lang of LANGS) for (const cookie of ['_ga', ANALYTICS_ID.replace('G-', '_ga_')]) assert.ok(mainOf(page('privacy', lang)).includes(`<strong>${cookie}</strong>`), `${lang}: ${cookie}`);
  const others = [...scripts.filter((_, i) => files[i] !== 'analytics.js'), ...SITE_PAGES.map((p) => page(p.id, 'en'))].join('\n');
  assert.doesNotMatch(others, /document\.cookie|localStorage|indexedDB/);
});

test('the policy is dated by its last change, in its text and in the sitemap', () => {
  const date = checkedOn('privacy');
  assert.match(date, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(page('privacy', 'en'), new RegExp(`Last updated on <time datetime="${date}">`));
  assert.match(page('privacy', 'es'), new RegExp(`Última actualización: <time datetime="${date}">`));
  assert.ok(read('sitemap.xml').includes(`<loc>${ORIGIN}/privacy/</loc>\n    <lastmod>${date}</lastmod>`));
});

test('the contents of the policy lead to its sections', () => {
  for (const lang of LANGS) {
    const main = mainOf(page('privacy', lang));
    assert.ok(main.includes(`id="toc-title">${{ en: 'On this page', es: 'En esta página' }[lang]}</p>`), lang);
    const links = [...main.match(/<nav class="toc[\s\S]*?<\/nav>/)[0].matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    assert.ok(links.length >= 8, lang);
    assert.deepEqual(links, [...main.matchAll(/<section id="([^"]+)"/g)].map((m) => m[1]), lang);
  }
});

test('a long word, such as the email address, wraps on a small phone instead of widening the page', () => {
  const css = fs.readFileSync(path.join(ROOT, 'assets/css/styles.css'), 'utf8');
  assert.match(css.match(/\n\.prose p,\r?\n\.prose li \{([^}]*)\}/)[1], /overflow-wrap: anywhere;/);
});
