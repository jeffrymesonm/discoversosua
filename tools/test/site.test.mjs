import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAGES, LANGS, ORIGIN, BRAND, EMAIL, basePath, pagePath, pageFile, rootPrefix, relativeHref } from '../../src/site.mjs';

test('site constants', () => {
  assert.equal(ORIGIN, 'https://discoversosua.com');
  assert.equal(EMAIL, 'discovercabaretesosua@gmail.com');
  assert.equal(basePath('https://jeffrymesonm.github.io/discoversosua'), '/discoversosua/');
  assert.equal(basePath('https://discoversosua.com'), '/');
  assert.equal(BRAND, 'Discover Sosúa');
  assert.deepEqual(LANGS, ['en', 'es']);
  assert.deepEqual(PAGES.map((p) => p.id), ['home', 'eat', 'live-music', 'activities', 'excursions', 'getting-around', 'tips']);
});

test('pagePath: English at the root, Spanish under /es/', () => {
  assert.equal(pagePath('home', 'en'), '/');
  assert.equal(pagePath('home', 'es'), '/es/');
  assert.equal(pagePath('eat', 'en'), '/eat/');
  assert.equal(pagePath('eat', 'es'), '/es/eat/');
});

test('pageFile: folder index files', () => {
  assert.equal(pageFile('home', 'en'), 'index.html');
  assert.equal(pageFile('home', 'es'), 'es/index.html');
  assert.equal(pageFile('getting-around', 'en'), 'getting-around/index.html');
  assert.equal(pageFile('eat', 'es'), 'es/eat/index.html');
});

test('rootPrefix: path back to the site root', () => {
  assert.equal(rootPrefix('home', 'en'), '');
  assert.equal(rootPrefix('eat', 'en'), '../');
  assert.equal(rootPrefix('home', 'es'), '../');
  assert.equal(rootPrefix('eat', 'es'), '../../');
});

test('relativeHref between pages and languages', () => {
  assert.equal(relativeHref('home', 'en', 'eat', 'en'), 'eat/');
  assert.equal(relativeHref('eat', 'en', 'live-music', 'en'), '../live-music/');
  assert.equal(relativeHref('eat', 'es', 'eat', 'en'), '../../eat/');
  assert.equal(relativeHref('eat', 'en', 'home', 'es'), '../es/');
  assert.equal(relativeHref('home', 'es', 'home', 'en'), '../');
  assert.equal(relativeHref('eat', 'en', 'home', 'en'), '../');
});

test('unknown page id throws', () => {
  assert.throws(() => pagePath('nope', 'en'), /Unknown page/);
});
