import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { contrastRatio } from '../lib/contrast.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const css = read('assets/css/styles.css');
const preloaderCss = read('assets/css/preloader.css');
const assetFiles = [
  ...fs.readdirSync(path.join(root, 'assets/js')).map((f) => `assets/js/${f}`),
  'assets/css/styles.css', 'assets/css/preloader.css',
];

test('contrastRatio follows WCAG', () => {
  assert.equal(Math.round(contrastRatio('#000000', '#ffffff') * 10) / 10, 21);
  assert.equal(contrastRatio('#777777', '#777777'), 1);
});

test('design tokens of the spec', () => {
  for (const token of ['--color-bg: #f5f0e8', '--color-card: #ede7db', '--color-fg: #12282b', '--color-accent: #0b6b74']) {
    assert.ok(css.includes(token), token);
  }
});

test('text and buttons reach AA contrast', () => {
  assert.ok(contrastRatio('#12282b', '#f5f0e8') >= 4.5);
  assert.ok(contrastRatio('#0b6b74', '#f5f0e8') >= 4.5);
  assert.ok(contrastRatio('#ffffff', '#0b6b74') >= 4.5);
  assert.ok(contrastRatio('#f5f0e8', '#0b6b74') >= 4.5); // preloader counter on the turquoise screen
});

test('nothing is loaded from another server', () => {
  assert.doesNotMatch(css + preloaderCss, /@import|url\((['"])?(https?:)?\/\//);
});

test('fonts are self-hosted', () => {
  assert.match(css, /@font-face\s*{[^}]*shantell-sans\.woff2/);
  assert.match(css, /@font-face\s*{[^}]*inter\.woff2/);
});

test('no leftovers of the templates or of runtime translation', () => {
  for (const f of assetFiles) {
    assert.doesNotMatch(read(f), /Casa Canela|V[ée]rtice|SiteI18n|i18n:change|caf[ée]\b|coffee|presupuesto|\bdish/i, f);
  }
});

test('no frosted tags above titles', () => {
  assert.doesNotMatch(css, /^\.tag\b/m);
});

test('the booking label looks like a button but is not one', () => {
  assert.match(css, /\.btn--soon\s*{[^}]*cursor:\s*default/);
});

test('scripts read their labels from data attributes', () => {
  assert.match(read('assets/js/menu.js'), /data-label-open/);
  assert.match(read('assets/js/guide-filter.js'), /data-status-many/);
  assert.match(read('assets/js/guide-filter.js'), /\[data-guide-grid\]/);
  assert.match(read('assets/js/intro.js'), /site:loaded/);
});

import { blend } from '../lib/contrast.mjs';

test('secondary text (the muted token) reaches AA on the page and on cards', () => {
  const m = css.match(/--color-muted: rgba\((\d+), (\d+), (\d+), ([\d.]+)\)/);
  assert.ok(m, 'muted token');
  const hex = '#' + [m[1], m[2], m[3]].map((n) => Number(n).toString(16).padStart(2, '0')).join('');
  const alpha = Number(m[4]);
  assert.equal(blend('#000000', 0.5, '#ffffff'), '#808080');
  for (const bg of ['#f5f0e8', '#ede7db']) assert.ok(contrastRatio(blend(hex, alpha, bg), bg) >= 4.5, bg);
});

test('without JavaScript the menu button is hidden (the footer links every page)', () => {
  assert.match(css, /html:not\(\.js\) \.menu-toggle\s*{\s*display: none;/);
});

test('no unused scripts ship', () => {
  assert.ok(!fs.existsSync(path.join(root, 'assets/js/hero-video.js')));
});

test('the buttons of excursion and info cards wrap on narrow phones instead of leaving their card', () => {
  assert.match(css, /\.trip__actions \.btn,\s*\.info-card__actions \.btn\s*{[^}]*max-width:\s*100%[^}]*white-space:\s*normal/);
});

test('the text does not move when its font arrives: the one shown meanwhile takes the same room', () => {
  const face = css.match(/@font-face\s*{[^}]*font-family: "Inter Fallback";[^}]*}/)?.[0] ?? '';
  for (const part of [/src: local\("Arial"\), local\("Roboto"\);/, /size-adjust: 107%;/, /ascent-override:/, /descent-override:/, /line-gap-override: 0%;/]) assert.match(face, part);
  assert.match(css, /--font-body: "Inter", "Inter Fallback", /);
});
