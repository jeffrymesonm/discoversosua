import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkEntries } from '../lib/data-check.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { VENUES, NIGHTS, DAY_NAMES, musicDays } from '../../src/data/music.mjs';

const SRC = [{ by: 'user', checked: '2026-12-20' }];

test('checkEntries reports an entry without sources', () => {
  assert.deepEqual(checkEntries('x', [{ id: 'a', sources: [] }]), ['x/a: no sources']);
});

test('checkEntries reports an empty translation, however deep', () => {
  assert.equal(checkEntries('x', [{ id: 'a', name: { en: 'A', es: '' }, sources: SRC }]).length, 1);
  assert.equal(checkEntries('x', [{ id: 'a', facts: [{ en: 'A' }], sources: SRC }]).length, 1);
});

test('checkEntries reports missing or duplicate ids and bad sources', () => {
  assert.equal(checkEntries('x', [{ sources: SRC }]).length, 1);
  assert.equal(checkEntries('x', [{ id: 'a', sources: SRC }, { id: 'a', sources: SRC }]).length, 1);
  assert.equal(checkEntries('x', [{ id: 'a', sources: [{ checked: '2026-12-20' }] }]).length, 1);
  assert.equal(checkEntries('x', [{ id: 'a', sources: [{ url: 'https://a.b', by: 'user', checked: '2026-12-20' }] }]).length, 1);
  assert.equal(checkEntries('x', [{ id: 'a', sources: [{ url: 'https://a.b', checked: '20-12-2026' }] }]).length, 1);
});

test('checkEntries wants https, except from the museum that only answers on http', () => {
  const from = (url) => checkEntries('x', [{ id: 'a', sources: [{ url, checked: '2026-12-22' }] }]).length;
  assert.equal(from('http://example.org/'), 1);
  assert.equal(from('http://www.sosuamuseum.org.example.org/'), 1);
  assert.equal(from('http://www.sosuamuseum.org/our-origins/'), 0);
});

test('excursions: the five the user picked, with valid data', () => {
  assert.deepEqual(checkEntries('excursions', EXCURSIONS), []);
  assert.deepEqual(EXCURSIONS.map((e) => e.id), ['city-tour', 'punta-rusia', 'damajagua', 'horseback', 'catamaran']);
});

test('excursion prices: US$5 per person over SG Caribbean, boats at the price of the source', () => {
  const usd = (id) => EXCURSIONS.find((e) => e.id === id).prices.map((p) => p.usd);
  assert.deepEqual(usd('city-tour'), [35, 25, 20, 17]);
  assert.deepEqual(usd('punta-rusia'), [128.95, 105, 90]);
  assert.deepEqual(usd('horseback'), [90, 75, 70, 65]);
  assert.deepEqual(usd('damajagua'), [105, 80, 70, 55]);
  assert.deepEqual(EXCURSIONS.find((e) => e.id === 'damajagua').prices.map((p) => p.optionUsd), [125, 105, 85, 75]);
  assert.deepEqual(EXCURSIONS.find((e) => e.id === 'catamaran').boats.map((b) => [b.name.en, b.usd, b.included, b.extraUsd]), [
    ['The Ocean King IV', 1000, 15, 45],
    ['Fountaine Pajot 43 ft', 1100, 15, 25],
    ['Libreterre 52 ft', 1250, 20, 25],
    ['Blue Sky (with jacuzzi)', 1300, 15, 30],
  ]);
});

test('each "from" price is the lowest price of its excursion', () => {
  for (const e of EXCURSIONS) {
    const all = e.boats ? e.boats.map((b) => b.usd) : e.prices.map((p) => p.usd);
    assert.equal(e.from.usd, Math.min(...all), e.id);
  }
});

test('live music: Wednesday, Friday and Saturday, as the local guide lists them', () => {
  assert.deepEqual(musicDays().map(({ day, venues }) => [day, venues.map((v) => v.id)]), [
    [3, ['finish-line']],
    [5, ['hard-rock', 'voramar']],
    [6, ['hard-rock', 'smileys', 'finish-line']],
  ]);
  for (const night of NIGHTS) assert.ok(VENUES.some((v) => v.id === night.venue), night.venue);
  assert.deepEqual(VENUES.filter((v) => !NIGHTS.some((n) => n.venue === v.id)).map((v) => v.id), ['chill-and-grill'], 'the only one with no fixed night');
});

test('each place with music has a web source', () => {
  assert.deepEqual(checkEntries('venues', VENUES), []);
  for (const v of VENUES) assert.ok(v.sources.some((s) => s.url), v.id);
});

test('day names: seven per language, Sunday first', () => {
  assert.equal(DAY_NAMES.en.length, 7);
  assert.equal(DAY_NAMES.es.length, 7);
  assert.equal(DAY_NAMES.en[2], 'Tuesday');
  assert.equal(DAY_NAMES.es[2], 'Martes');
});
