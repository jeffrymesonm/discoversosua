import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkEntries } from '../lib/data-check.mjs';
import { RANKING, RESTAURANTS, OTHER_PLACES, ALL_RESTAURANTS } from '../../src/data/restaurants.mjs';
import { ACTIVITIES } from '../../src/data/activities.mjs';
import { TRANSPORT, TRANSPORT_NOTE } from '../../src/data/transport.mjs';
import { TIPS, TIP_GROUPS, USEFUL_SITES } from '../../src/data/tips.mjs';
import { VENUES } from '../../src/data/music.mjs';

const COLLECTIONS = { ALL_RESTAURANTS, ACTIVITIES, TRANSPORT, TIPS };

test('every researched entry has sources and both languages', () => {
  for (const [name, entries] of Object.entries(COLLECTIONS)) assert.deepEqual(checkEntries(name, entries), [], name);
});

test('restaurants: a top 5 with an honest ranking line', () => {
  assert.equal(RESTAURANTS.length, 5);
  const labels = {
    tripadvisor: { en: 'Ranking from Tripadvisor, December 2026', es: 'Ranking de Tripadvisor, diciembre de 2026' },
    guides: { en: 'Based on Restaurant Guru and local food guides, December 2026', es: 'Según Restaurant Guru y guías gastronómicas locales, diciembre de 2026' },
  };
  assert.deepEqual(RANKING.label, labels[RANKING.kind]);
  assert.match(RANKING.url, /^https:\/\//);
  if (RANKING.kind !== 'tripadvisor') assert.doesNotMatch(JSON.stringify(RANKING), /Tripadvisor/);
});

test('restaurants: the user’s own picks stay out of the top 5 of the guides', () => {
  assert.deepEqual(OTHER_PLACES.map((g) => [g.id, g.places.map((r) => r.id)]), [
    ['local', ['tony-yaroa', 'copa-cabana']], ['more', ['margot', 'hispaniola-diners-club']],
  ]);
  const others = OTHER_PLACES.flatMap((g) => g.places);
  assert.deepEqual(ALL_RESTAURANTS, [...RESTAURANTS, ...others]);
  for (const r of others) {
    assert.ok(r.sources.some((s) => s.by === 'user'), r.id);
    assert.ok(r.sources.some((s) => s.url), r.id);
  }
});

test('activities: diving, dance classes, the horse ranch and the four the user will sell are bookable, in order', () => {
  assert.deepEqual(ACTIVITIES.filter((a) => a.bookable).map((a) => a.id),
    ['scuba-diving', 'dance-classes', 'horse-ranch', 'dominican-cooking', 'neighborhood-tour', 'laguna-dudu-playa-grande', 'whale-watching']);
  assert.deepEqual(ACTIVITIES.filter((a) => !a.bookable).map((a) => a.id),
    ['playa-sosua', 'playa-alicia', 'snorkel-diving', 'jewish-museum', 'live-music', 'catamaran', 'laguna-sov',
      'puerto-plata', 'damajagua', 'cayo-arena', 'horseback', 'cabarete', 'rio-san-juan']);
  assert.equal(ACTIVITIES.find((a) => a.id === 'live-music').page, 'live-music');
  // Cabarete has the photo of the sister guide; an excursion, its own.
  for (const a of ACTIVITIES.filter((x) => !['live-music', 'cabarete'].includes(x.id) && !x.excursion)) assert.equal(a.photo.src, `assets/img/activities/${a.id}.webp`);
});

test('transport: the options that sources confirm for Sosúa, grouped, no prices yet', () => {
  assert.deepEqual(TRANSPORT.map((m) => [m.group, m.id]), [
    ['public', 'guagua'], ['public', 'carrito'], ['public', 'motoconcho'],
    ['private', 'taxi'],
    ['intercity', 'caribe-tours'],
  ]);
  assert.ok(TRANSPORT.every((m) => m.price === null));
});

test('transport: the note about walking has its source', () => {
  assert.deepEqual(checkEntries('transport-notes', [TRANSPORT_NOTE]), []);
  assert.match(TRANSPORT_NOTE.body.en, /on foot/);
});

test('tips: grouped in page order, and no useful websites until the user sends them', () => {
  assert.deepEqual(TIP_GROUPS, ['before', 'money', 'health', 'safety']);
  assert.deepEqual(TIPS.map((tip) => tip.group), [...TIPS].sort((a, b) => TIP_GROUPS.indexOf(a.group) - TIP_GROUPS.indexOf(b.group)).map((tip) => tip.group));
  for (const group of TIP_GROUPS) assert.ok(TIPS.filter((tip) => tip.group === group).length >= 3, group);
  assert.deepEqual(USEFUL_SITES, []);
});

test('tips: what every visitor has to know is there', () => {
  for (const id of ['e-ticket', 'passport', 'airport', 'insurance', 'cash', 'power', 'water', 'sea', 'emergency', 'night']) assert.ok(TIPS.some((tip) => tip.id === id), id);
});

test('tips: the ATM with the lowest fee for foreign cards is the one the user named', () => {
  const tip = TIPS.find((x) => x.id === 'atm-fee');
  for (const lang of ['en', 'es']) assert.match(tip.body[lang], /La Nacional/, lang);
  assert.ok(tip.sources.some((src) => src.by === 'user'));
});

test('tips: links go to official pages the tip cites', () => {
  const official = /^https:\/\/([a-z]+\.)*(gob\.do|godominicanrepublic\.com|cdc\.gov)(\/|$)/;
  for (const tip of TIPS.filter((x) => x.link)) assert.match(tip.link.url, official, tip.id);
  assert.equal(TIPS.find((tip) => tip.id === 'e-ticket').link.url, 'https://eticket.migracion.gob.do');
});

test('tips: the seasons are those of the north coast, where winter is the rainy time', () => {
  const season = TIPS.find((tip) => tip.id === 'season');
  assert.match(season.body.en, /rains least from June to September/);
  assert.match(season.body.es, /llueve menos de junio a septiembre/);
  assert.doesNotMatch(JSON.stringify(TIPS), /driest from December|December to April is the driest/);
});

test('activities: only diving, the dance classes and the horse ranch take bookings today, on the site of whoever gives them', () => {
  assert.deepEqual(ACTIVITIES.filter((a) => a.booking).map((a) => a.id), ['scuba-diving', 'dance-classes', 'horse-ranch']);
  const ranch = 'https://www.ranchoelcontento.com/kontakt/';
  assert.deepEqual(ACTIVITIES.find((a) => a.id === 'horse-ranch').booking, { site: 'Rancho El Contento', url: { en: ranch, es: ranch } });
  // The site of Superior Dive is only in English.
  const contact = 'https://superiordivesosua.com/scuba-diving-in-sosua-contact-us-at-superior-dive-sosua/';
  assert.deepEqual(ACTIVITIES.find((a) => a.id === 'scuba-diving').booking, { site: 'Superior Dive', url: { en: contact, es: contact } });
  const { booking, body } = ACTIVITIES.find((a) => a.id === 'dance-classes');
  assert.deepEqual(booking, { site: 'Salsa Bachata Cabarete', url: { en: 'https://salsabachatacabarete.com/index-en.html', es: 'https://salsabachatacabarete.com/' } });
  for (const lang of ['en', 'es']) assert.match(body[lang], /Cabarete/);
});

test('no prices in activities, transport or tips, except the one the user asked for: the horse ranch', () => {
  assert.deepEqual(ACTIVITIES.find((a) => a.id === 'horse-ranch').glance.cost, { en: 'from US$50 per person, pickup not included', es: 'desde US$50 por persona, sin la recogida' });
  const others = ACTIVITIES.filter((a) => a.id !== 'horse-ranch');
  assert.doesNotMatch(JSON.stringify({ others, TRANSPORT, TIPS }), /US\$|RD\$|DOP|€|\$\s?\d/);
});

test('no phone numbers in the guide data, except 911 in the emergency tip', () => {
  assert.doesNotMatch(JSON.stringify({ ...COLLECTIONS, VENUES }), /\b(809|829|849)\b|\+1/);
  assert.doesNotMatch(JSON.stringify({ ...COLLECTIONS, VENUES, TIPS: TIPS.filter((tip) => tip.id !== 'emergency') }), /\b911\b/);
});

test('the Jewish Museum is closed for now: its card says so first, and nothing offers it as a plan', () => {
  const museum = ACTIVITIES.find((a) => a.id === 'jewish-museum');
  assert.match(museum.body.en, /^Closed for now\./);
  assert.match(museum.body.es, /^Cerrado por el momento\./);
  assert.equal(museum.closed, true);
  assert.equal(museum.glance, undefined);
});
