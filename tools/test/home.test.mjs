import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from '../build.mjs';
import { LANGS, pageFile } from '../../src/site.mjs';
import { ROOT } from '../lib/image-size.mjs';

let outDir;
const page = (id, lang) => fs.readFileSync(path.join(outDir, pageFile(id, lang)), 'utf8');
const filterValues = (h) => [...h.matchAll(/data-filter="([^"]+)"/g)].map((m) => m[1]);
const cardsIn = (h, c) => (h.match(new RegExp(`data-category="${c}"`, 'g')) || []).length;
const cardCount = (h) => (h.match(/data-category="/g) || []).length;

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-home-'));
  build({ root: ROOT, outDir });
});

test('the brand is the handwritten h1 that fills the width', () => {
  for (const l of LANGS) assert.match(page('home', l), /<h1[^>]*data-fit[^>]*>\s*Discover Sosúa\s*<\/h1>/);
});

test('the guide filters, in order, and at least one card per category', () => {
  for (const l of LANGS) {
    const h = page('home', l);
    assert.deepEqual(filterValues(h), ['all', 'eat', 'live-music', 'activities', 'excursions']);
    for (const c of ['eat', 'live-music', 'activities', 'excursions']) assert.ok(cardsIn(h, c) >= 1, `${l} ${c}`);
  }
  assert.equal(cardCount(page('home', 'en')), cardCount(page('home', 'es')));
});

test('the filter status sentences are written in the page language', () => {
  assert.match(page('home', 'es'), /data-filter-status data-status-one="[^"]*1[^"]*" data-status-many="[^"]*\{n\}[^"]*"/);
});

test('without JavaScript the tonight card shows the week', () => {
  for (const l of LANGS) {
    const text = page('home', l).match(/data-tonight-text>([^<]*)</)[1].trim();
    assert.ok(text.length > 0, l);
  }
  assert.match(page('home', 'en'), /data-tonight-text>Wed, Fri and Sat</);
});

test('the hero frame shows the still photo, first to load', () => {
  assert.match(page('home', 'en'), /data-hero-media[\s\S]*?<img[^>]*src="assets\/img\/hero-poster\.webp\?*[^"]*"[^>]*fetchpriority="high"/);
});

test('the home loads the scripts its pieces need', () => {
  const h = page('home', 'en');
  for (const s of ['intro', 'trail', 'guide-filter', 'tonight', 'scroll-effects']) assert.match(h, new RegExp(`assets/js/${s}\\.js\\?v=`), s);
});

test('the opening exists only on the home page, and only JavaScript starts it', () => {
  for (const l of LANGS) {
    const h = page('home', l);
    assert.doesNotMatch(h.match(/<html[^>]*>/)[0], /is-preloading/);
    assert.match(h, /data-preloader/);
    assert.match(h, /assets\/js\/intro-gate\.js\?v=/);
    assert.match(h, /assets\/css\/mask\.css\?v=/);
  }
  for (const id of ['eat', 'live-music', 'activities', 'excursions', 'getting-around', 'services', 'tips']) {
    for (const l of LANGS) assert.doesNotMatch(page(id, l), /preloader\.js|intro-gate\.js|data-preloader/, `${id}/${l}`);
  }
});

test('the opening lands on the same photo the hero shows', () => {
  for (const l of LANGS) {
    const h = page('home', l);
    const copy = h.match(/<img[^>]*data-preloader-hero[^>]*>/)[0].match(/src="([^"]+)"/)[1];
    const hero = h.match(/data-hero-media[\s\S]*?<img[^>]*src="([^"]+)"/)[1];
    assert.equal(copy, hero);
  }
});

test('the mask of the opening shows only photos of Sosúa', () => {
  const slides = page('home', 'en').match(/data-preloader-slides>[\s\S]*?<\/div>/)[0];
  assert.deepEqual([...slides.matchAll(/src="([^"?]+)/g)].map(([, src]) => src), [1, 4, 5].map((n) => `assets/img/intro/${n}.webp`));
});

test('the floating cards of the hero are links, each to its own page', () => {
  const targets = { left: 'activities/#snorkel-diving', right: 'live-music/' };
  for (const l of LANGS) {
    for (const [side, target] of Object.entries(targets)) {
      const [, attrs, href] = page('home', l).match(new RegExp(`<div class="float-card float-card--${side}"([^>]*)>\\s*<a class="float-card__inner card" href="([^"]+)"`)) ?? [];
      assert.equal(href, target, `${l} ${side}`);
      assert.doesNotMatch(attrs, /aria-hidden/, `${l} ${side}: a link is never hidden from screen readers`);
      const [pageId, anchor] = target.split('/#');
      if (anchor) assert.ok(page(pageId, l).includes(`id="${anchor}"`), `${l} ${target}`);
    }
  }
});

test('the tonight card is about real places, so it shows no stock photo', () => {
  for (const l of LANGS) {
    const card = page('home', l).match(/<div class="float-card float-card--right"[\s\S]*?data-tonight-text[\s\S]*?<\/a>\s*<\/div>/)[0];
    assert.doesNotMatch(card, /<img\b/, l);
    assert.match(card, /float-card__mark/, l);
  }
});

test('the tonight card gets each night with how many places have music, picking none', () => {
  const nights = (lang) => JSON.parse(page('home', lang).match(/data-nights="([^"]*)"/)[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&'));
  assert.deepEqual(nights('en'), [
    { day: 3, where: 'The Finish Line' },
    { day: 5, where: '2\u00A0places' },
    { day: 6, where: '3\u00A0places' },
  ]);
  assert.deepEqual(nights('es').map((n) => n.where), ['The Finish Line', '2\u00A0sitios', '3\u00A0sitios']);
  assert.match(page('home', 'es'), /data-day-names="\[&quot;Dom&quot;,&quot;Lun&quot;,&quot;Mar&quot;,&quot;Mié&quot;/);
});

test('no promise of music "tonight" or "each night" outside the tonight card', () => {
  assert.doesNotMatch(page('home', 'en'), /each night/);
  assert.doesNotMatch(page('home', 'es'), /cada noche|esta noche/i);
});

test('card links are named by their title, not by the photo description', () => {
  const grid = page('home', 'en').match(/data-guide-grid>[\s\S]*?<\/ul>/)[0];
  for (const tag of grid.match(/<img\b[^>]*>/g)) assert.match(tag, /alt=""/);
});

test('guide cards do not repeat the booking label', () => {
  assert.doesNotMatch(page('home', 'en'), /guide-item__meta">Booking opens soon</);
});

test('the five excursions fill their rows: no card is left alone in half a row', () => {
  const css = fs.readFileSync(new URL('../../assets/css/styles.css', import.meta.url), 'utf8');
  for (const l of LANGS) {
    const grid = page('home', l).match(/<ul class="highlight-grid highlight-grid--five">[\s\S]*?<\/ul>/)?.[0] ?? '';
    assert.equal((grid.match(/<li\b/g) || []).length, 5, l);
  }
  // Phones: two by two, and the last one across. Tablets: three and two. Wide screens: the five in a row.
  assert.match(css, /\.highlight-grid--five > :last-child \{\s*grid-column: span 2;/);
  assert.match(css, /\.highlight-grid--five \{\s*grid-template-columns: repeat\(6, minmax\(0, 1fr\)\);/);
  assert.match(css, /\.highlight-grid--five \{\s*grid-template-columns: repeat\(5, minmax\(0, 1fr\)\);/);
});
