import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkOutput } from '../lib/output-check.mjs';
import { EMAIL } from '../../src/site.mjs';

const ok = '<!doctype html>\n<!-- GENERATED -->\n<meta charset="utf-8"><h1>A</h1>';
const all = () => true;

test('a clean page passes', () => {
  assert.deepEqual(checkOutput('a.html', ok, all), []);
});

test('exactly one h1', () => {
  assert.equal(checkOutput('a.html', ok + '<h1>B</h1>', all).length, 1);
  assert.equal(checkOutput('a.html', '<meta charset="utf-8">', all).length, 1);
});

test('charset must come early', () => {
  assert.equal(checkOutput('a.html', `<!doctype html>${' '.repeat(1100)}<meta charset="utf-8"><h1>A</h1>`, all).length, 1);
});

test('no contact links other than the site’s email, no template names', () => {
  for (const bad of ['<a href="tel:+1">x</a>', '<a href="https://wa.me/1">x</a>', '<a href="mailto:a@b.c">x</a>', `<a href="mailto:${EMAIL}.evil.com">x</a>`, `<a href="mailto:${EMAIL},a@b.c">x</a>`, 'Casa Canela', 'Vértice']) {
    assert.equal(checkOutput('a.html', ok + bad, all).length, 1, bad);
  }
  assert.deepEqual(checkOutput('a.html', ok + `<a href="mailto:${EMAIL}">x</a>`, all), []);
  assert.deepEqual(checkOutput('a.html', ok + '<p>Ultra Infinity Hotel: on the beach</p>', all), []);
});

test('nothing loaded from another server', () => {
  for (const bad of ['<link rel="stylesheet" href="https://fonts.googleapis.com/x">', '<script src="//cdn.x/y.js"></script>',
    '<img src="https://x/y.jpg" alt="">', '<link href="https://x/f.woff2" rel="preload" as="font">', '<video poster="https://x/p.jpg"></video>']) {
    assert.equal(checkOutput('a.html', ok + bad, all).length, 1, bad);
  }
});

test('outbound links and SEO tags are fine', () => {
  assert.deepEqual(checkOutput('a.html', ok + '<a href="https://discovercabarete.com/">x</a><link rel="canonical" href="https://discoversosua.com/">', all), []);
});

test('local links and files must exist', () => {
  const exists = (p) => ['eat/index.html', 'assets/img/a.webp', 'index.html'].includes(p);
  assert.deepEqual(checkOutput('es/eat/index.html', ok + '<a href="../../eat/">x</a><img src="../../assets/img/a.webp?v=1" alt=""><a href="#main">x</a>', exists), []);
  assert.equal(checkOutput('a.html', ok + '<img src="assets/img/nope.webp" alt="">', exists).length, 1);
  assert.deepEqual(checkOutput('404.html', ok + '<a href="/eat/">x</a>', exists), []);
});

test('no id used twice, and the JSON-LD has valid JSON', () => {
  assert.equal(checkOutput('a.html', ok + '<div id="x"></div><p id="x"></p>', all).length, 1);
  assert.deepEqual(checkOutput('a.html', ok + '<div id="x"></div><script type="application/ld+json">{"@id":"x"}</script>', all), []);
  assert.equal(checkOutput('a.html', ok + '<script type="application/ld+json">{"@id": }</script>', all).length, 1);
});
