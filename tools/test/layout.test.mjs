import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { PAGES, LANGS, EMAIL, SISTER, relativeHref, rootPrefix } from '../../src/site.mjs';
import { UI, ui } from '../../src/i18n/ui.mjs';
import { bookingSoon, formatUsd, img, pageHero, picture, photoNote } from '../../src/components.mjs';
import { renderDocument } from '../../src/layout.mjs';
import { ROOT, imageSize } from '../lib/image-size.mjs';

const doc = (pageId, lang) => renderDocument({ pageId, lang, title: 'T', description: 'D', main: '<main id="main"><h1>X</h1></main>', jsonLd: [], scripts: [] });

test('UI strings: same keys in both languages, none empty', () => {
  assert.deepEqual(Object.keys(UI.en).sort(), Object.keys(UI.es).sort());
  for (const lang of LANGS) for (const [k, v] of Object.entries(UI[lang])) assert.ok(v.trim(), `${lang}.${k}`);
  assert.throws(() => ui('nope', 'en'), /Missing UI string/);
});

test('every page has its title, description, h1 and quick answer', () => {
  for (const p of PAGES) for (const lang of LANGS) {
    for (const part of ['title', 'description', 'h1', 'lead']) assert.ok(ui(`page.${p.id}.${part}`, lang), `${p.id}.${part}`);
  }
});

test('the layout adds no h1, sets the language and keeps the charset first', () => {
  for (const p of PAGES) for (const lang of LANGS) {
    const html = doc(p.id, lang);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.ok(html.indexOf('<meta charset="utf-8">') < 1024);
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.doesNotMatch(html, /tel:|wa\.me/);
  }
});

test('the footer of every page gives the email address, and it is the only one', () => {
  for (const p of PAGES) for (const lang of LANGS) {
    const html = doc(p.id, lang);
    assert.deepEqual(html.match(/mailto:[^"]*/g), [`mailto:${EMAIL}`], `${p.id}/${lang}`);
    assert.ok(html.slice(html.indexOf('<footer')).includes(`${ui('footer.email', lang)} <a class="site-footer__email" href="mailto:${EMAIL}" aria-haspopup="dialog" data-write-open>${EMAIL}</a>`), `${p.id}/${lang}`);
  }
});

test('the footer of every page links to the sister guide of Cabarete, in the page language', () => {
  for (const p of PAGES) for (const lang of LANGS) {
    const html = doc(p.id, lang);
    assert.ok(html.slice(html.indexOf('<footer')).includes(`${ui('footer.sister', lang)} <a href="${SISTER.url[lang]}" rel="noopener">Discover Cabarete</a>`), `${p.id}/${lang}`);
  }
  assert.deepEqual(SISTER.url, { en: 'https://discovercabarete.com/', es: 'https://discovercabarete.com/es/' });
});

test('the language switch leads to the same page in the other language', () => {
  for (const p of PAGES) for (const lang of LANGS) {
    const other = lang === 'en' ? 'es' : 'en';
    assert.ok(doc(p.id, lang).includes(`href="${relativeHref(p.id, lang, p.id, other)}" hreflang="${other}"`), `${p.id}/${lang}`);
  }
});

test('every page links the icons at the site root, at an address that never changes', () => {
  for (const p of PAGES) for (const lang of LANGS) {
    const icons = [...doc(p.id, lang).matchAll(/<link rel="(?:icon|apple-touch-icon)" href="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(icons, ['favicon.ico', 'favicon.svg', 'favicon-96x96.png', 'apple-touch-icon.png'].map((f) => rootPrefix(p.id, lang) + f), `${p.id}/${lang}`);
  }
});

test('the icon files have the sizes their links announce, with 48 px for Google', () => {
  const bytes = (file) => fs.readFileSync(path.join(ROOT, file));
  const ico = bytes('favicon.ico');
  assert.deepEqual(Array.from({ length: ico.readUInt16LE(4) }, (_, i) => ico[6 + 16 * i]), [16, 32, 48]);
  const pngSize = (file) => [bytes(file).readUInt32BE(16), bytes(file).readUInt32BE(20)];
  assert.deepEqual(pngSize('favicon-96x96.png'), [96, 96]);
  assert.deepEqual(pngSize('apple-touch-icon.png'), [180, 180]);
  assert.match(bytes('favicon.svg').toString('utf8'), /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 96 96">/);
});

test('the bar shows the logo, and its link names the brand', () => {
  for (const p of PAGES) for (const lang of LANGS) {
    const link = doc(p.id, lang).match(/<a class="site-nav__logo"[^>]*>.*?<\/a>/)[0];
    assert.ok(link.includes(`aria-label="${ui('nav.homeLabel', lang)}"`), `${p.id}/${lang}`);
    assert.ok(link.includes(`src="${rootPrefix(p.id, lang)}assets/img/logo.webp"`), `${p.id}/${lang}`);
  }
});

test('the current page is marked in the menu', () => {
  assert.match(doc('live-music', 'es'), /<a class="menu__link" href="\.\/" aria-current="page"/);
});

test('booking label is plain text in a button shape', () => {
  assert.equal(bookingSoon('en'), '<span class="btn btn--soon">Booking opens soon</span>');
  assert.equal(bookingSoon('es'), '<span class="btn btn--soon">Reservas muy pronto</span>');
});

test('prices are written the Dominican way in both languages', () => {
  assert.equal(formatUsd(12), 'US$12');
  assert.equal(formatUsd(123.95), 'US$123.95');
  assert.equal(formatUsd(1000), 'US$1,000');
  assert.equal(formatUsd(1250), 'US$1,250');
});

test('imageSize reads WebP dimensions', () => {
  assert.deepEqual(imageSize('assets/img/hero-poster.webp'), { width: 1394, height: 784 });
  assert.deepEqual(imageSize('assets/img/trail/3.webp'), { width: 422, height: 562 });
});

test('img takes its alt text from MEDIA and its size from the file', () => {
  const tag = img({ file: 'assets/img/snorkel.webp', lang: 'es', prefix: '../' });
  assert.match(tag, /src="\.\.\/assets\/img\/snorkel\.webp"/);
  assert.match(tag, /alt="Una persona haciendo snorkel bajo el agua, rodeada de peces rayados"/);
  assert.match(tag, /width="372" height="464"/);
  assert.match(img({ file: 'assets/img/snorkel.webp', lang: 'en', prefix: '', decorative: true }), /alt=""/);
  assert.throws(() => img({ file: 'assets/img/nope.webp', lang: 'en', prefix: '' }), /No MEDIA entry/);
});

test('page header: the handwritten h1, the quick answer and the page photo', () => {
  const html = pageHero({ pageId: 'eat', lang: 'en' });
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
  assert.ok(html.includes(ui('page.eat.h1', 'en')));
  assert.ok(html.includes(ui('page.eat.lead', 'en')));
  assert.match(pageHero({ pageId: 'services', lang: 'en' }), /src="\.\.\/assets\/img\/pages\/services\.webp"/);
});

test('a photo still to take shows its icon, hidden from screen readers and without a note', () => {
  const options = { file: 'assets/img/pages/live-music.webp', lang: 'en', prefix: '../', className: 'guide-item__img' };
  assert.match(picture(options), /^<span class="art guide-item__img" aria-hidden="true"><svg\b[\s\S]*<\/svg><\/span>$/);
  assert.equal(photoNote(options.file, 'en'), '');
  assert.match(picture({ ...options, file: 'assets/img/pages/services.webp' }), /^(<picture><source [^>]*>)?<img class="guide-item__img"/);
  const html = pageHero({ pageId: 'live-music', lang: 'en' });
  assert.match(html, /page-hero__frame--art[\s\S]*?class="art"/);
  assert.doesNotMatch(html, /<img\b/);
});

test('a page without its photo is shared with the photo of the home page', () => {
  const shared = (pageId) => renderDocument({ pageId, lang: 'en', title: 'T', description: 'D', main: '<main id="main"><h1>X</h1></main>', jsonLd: [], scripts: [] })
    .match(/<meta property="og:image" content="https:\/\/[^"]+\/assets\/img\/([^"]+)">/)[1];
  assert.equal(shared('live-music'), 'hero-poster.webp');
  assert.equal(shared('eat'), 'pages/eat.webp');
});

import { dayList } from '../../src/components.mjs';

test('day lists read naturally in each language', () => {
  assert.equal(dayList([2], 'en'), 'Tuesday');
  assert.equal(dayList([3, 4], 'en'), 'Wednesday and Thursday');
  assert.equal(dayList([3, 4], 'es'), 'Miércoles y jueves');
  assert.equal(dayList([2, 3, 5], 'es'), 'Martes, miércoles y viernes');
});

test('inner pages mark the session, so going home later skips the opening', () => {
  for (const id of ['eat', 'live-music', 'activities', 'excursions', 'getting-around', 'services', 'tips']) {
    for (const lang of LANGS) assert.match(doc(id, lang), /sessionStorage\.setItem\('ds-intro-seen', '1'\)/, `${id}/${lang}`);
  }
  for (const lang of LANGS) assert.doesNotMatch(doc('home', lang), /sessionStorage\.setItem\('ds-intro-seen'/);
});

test('the letters of the EN/ES switch are centered in their button', () => {
  const css = fs.readFileSync(path.join(ROOT, 'assets/css/styles.css'), 'utf8');
  const rule = css.match(/\n\.lang-switch__option \{([^}]*)\}/)[1];
  for (const line of ['display: flex;', 'align-items: center;', 'justify-content: center;']) assert.ok(rule.includes(line), line);
});

test('on a blog post, the menu marks the blog and the switch leads to the translation', () => {
  const html = renderDocument({ pageId: 'blog/transport', lang: 'es', title: 'T', description: 'D', main: '<main id="main"><h1>X</h1></main>', jsonLd: [], scripts: [], ogImage: 'assets/img/blog/public-transport.webp' });
  assert.match(html, /<a class="menu__link" href="\.\.\/" aria-current="true"/);
  assert.equal((html.match(/class="menu__link"[^>]*aria-current/g) || []).length, 1);
  assert.match(html, new RegExp(`class="lang-switch__option" href="${relativeHref('blog/transport', 'es', 'blog/transport', 'en')}"`));
});
