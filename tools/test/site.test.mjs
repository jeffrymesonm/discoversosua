import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PAGES, LEGAL_PAGES, SITE_PAGES, LANGS, ORIGIN, BRAND, EMAIL, basePath, pagePath, pageFile, pageTrail, rootPrefix, relativeHref } from '../../src/site.mjs';

test('site constants', () => {
  assert.equal(ORIGIN, 'https://discoversosua.com');
  assert.equal(EMAIL, 'discovercabaretesosua@gmail.com');
  assert.equal(basePath('https://jeffrymesonm.github.io/discoversosua'), '/discoversosua/');
  assert.equal(basePath('https://discoversosua.com'), '/');
  assert.equal(BRAND, 'Discover Sosúa');
  assert.deepEqual(LANGS, ['en', 'es']);
  assert.deepEqual(PAGES.map((p) => p.id), ['home', 'eat', 'live-music', 'activities', 'excursions', 'getting-around', 'services', 'tips', 'blog']);
  assert.deepEqual(SITE_PAGES.slice(0, PAGES.length), PAGES);
  assert.deepEqual(SITE_PAGES.slice(-LEGAL_PAGES.length), LEGAL_PAGES);
  assert.ok(SITE_PAGES.slice(PAGES.length, -LEGAL_PAGES.length).every((p) => /^(blog|excursions|activities)\/[a-z-]+$/.test(p.id)));
});

test('pagePath: English at the root, Spanish under /es/', () => {
  assert.equal(pagePath('home', 'en'), '/');
  assert.equal(pagePath('home', 'es'), '/es/');
  assert.equal(pagePath('eat', 'en'), '/eat/');
  assert.equal(pagePath('eat', 'es'), '/es/eat/');
  assert.equal(pagePath('blog/transport', 'en'), '/blog/public-transport-in-sosua/');
  assert.equal(pagePath('blog/transport', 'es'), '/es/blog/transporte-publico-en-sosua/');
  assert.equal(pagePath('excursions/damajagua', 'en'), '/excursions/damajagua-waterfalls/');
  assert.equal(pagePath('excursions/damajagua', 'es'), '/es/excursions/charcos-de-damajagua/');
});

test('pageFile: folder index files', () => {
  assert.equal(pageFile('home', 'en'), 'index.html');
  assert.equal(pageFile('home', 'es'), 'es/index.html');
  assert.equal(pageFile('getting-around', 'en'), 'getting-around/index.html');
  assert.equal(pageFile('services', 'es'), 'es/health-and-services/index.html');
  assert.equal(pageFile('eat', 'es'), 'es/eat/index.html');
});

test('rootPrefix: path back to the site root', () => {
  assert.equal(rootPrefix('home', 'en'), '');
  assert.equal(rootPrefix('eat', 'en'), '../');
  assert.equal(rootPrefix('home', 'es'), '../');
  assert.equal(rootPrefix('eat', 'es'), '../../');
  assert.equal(rootPrefix('blog/transport', 'es'), '../../../');
});

test('relativeHref between pages and languages', () => {
  assert.equal(relativeHref('home', 'en', 'eat', 'en'), 'eat/');
  assert.equal(relativeHref('eat', 'en', 'live-music', 'en'), '../live-music/');
  assert.equal(relativeHref('eat', 'es', 'eat', 'en'), '../../eat/');
  assert.equal(relativeHref('eat', 'en', 'home', 'es'), '../es/');
  assert.equal(relativeHref('home', 'es', 'home', 'en'), '../');
  assert.equal(relativeHref('eat', 'en', 'home', 'en'), '../');
  assert.equal(relativeHref('blog/transport', 'es', 'blog/transport', 'en'), '../../../blog/public-transport-in-sosua/');
});

test('the trail of a page goes through the page that lists it', () => {
  assert.deepEqual(pageTrail('home'), ['home']);
  assert.deepEqual(pageTrail('eat'), ['home', 'eat']);
  assert.deepEqual(pageTrail('blog/transport'), ['home', 'blog', 'blog/transport']);
  assert.deepEqual(pageTrail('activities/cabarete'), ['home', 'activities', 'activities/cabarete']);
});

test('unknown page id throws', () => {
  assert.throws(() => pagePath('nope', 'en'), /Unknown page/);
});
