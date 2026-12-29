import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkEntries } from '../lib/data-check.mjs';
import { serviceListNode, restaurantListNode, venueListNode } from '../lib/schema.mjs';
import { mapUrl } from '../../src/maps.mjs';
import { SERVICES, SERVICE_GROUPS } from '../../src/data/services.mjs';
import { ALL_RESTAURANTS } from '../../src/data/restaurants.mjs';
import { VENUES } from '../../src/data/music.mjs';
import { LANGS } from '../../src/site.mjs';
import { ui } from '../../src/i18n/ui.mjs';
import { t } from '../../src/text.mjs';
import { attr, esc } from '../lib/html.mjs';
import { faqsOf } from '../../src/data/faq.mjs';
import * as services from '../../src/pages/services.mjs';
import * as eat from '../../src/pages/eat.mjs';
import * as liveMusic from '../../src/pages/live-music.mjs';
import * as home from '../../src/pages/home.mjs';
import * as tips from '../../src/pages/tips.mjs';

const service = (id) => SERVICES.find((s) => s.id === id);
/** The card of an entry: from its id to the end of its element. */
const card = (html, id) => html.match(new RegExp(`<(li|article) class="info-card card" id="${id}"[\\s\\S]*?</\\1>`))[0];
/** The link to Google Maps a card must have: address, label and, for screen readers, the place. */
const hasMap = (html, { query, kind = 'place' }, name, lang) => html.includes(`href="${attr(mapUrl(query))}" rel="noopener">${esc(ui(`map.${kind}`, lang))}<span class="sr-only">: ${esc(name)}</span>`);

test('mapUrl searches Google Maps for the place, with every character encoded', () => {
  assert.equal(mapUrl('Chill & Grill Casa Linda'), 'https://www.google.com/maps/search/?api=1&query=Chill%20%26%20Grill%20Casa%20Linda');
  assert.throws(() => mapUrl(''), /map/);
  assert.throws(() => mapUrl(undefined), /map/);
});

test('every restaurant and live music venue has its map, named after the place for screen readers', () => {
  for (const [entries, page] of [[ALL_RESTAURANTS, eat], [VENUES, liveMusic]]) {
    for (const lang of LANGS) {
      const { main } = page.render(lang);
      for (const e of entries) assert.ok(hasMap(card(main, e.id), e.map, e.name, lang), `${e.id}/${lang}`);
    }
  }
});

test('a map button promises only what Google Maps has of the place', () => {
  const kinds = Object.fromEntries([...ALL_RESTAURANTS, ...VENUES].map((e) => [e.id, e.map.kind || 'place']));
  for (const id of ['waterfront-playa-alicia', 'casa-veintiuno', 'voramar']) assert.equal(kinds[id], 'phone', id);
  assert.equal(kinds.smileys, 'spot');
  assert.equal(ui('map.phone', 'es'), 'Mapa y teléfono');
  assert.doesNotMatch(ui('map.spot', 'en'), /phone|hours/i);
});

test('no two places share a map search', () => {
  const queries = [...ALL_RESTAURANTS, ...VENUES, ...SERVICES].filter((e) => e.map).map((e) => e.map.query);
  assert.equal(new Set(queries).size, queries.length);
});

test('structured data of restaurants, venues and services carries the map', () => {
  for (const node of [restaurantListNode('en'), venueListNode('en'), serviceListNode('en')]) {
    for (const { item } of node.itemListElement) assert.match(item.hasMap, /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/, item.name);
  }
});

test('Castaway’s goes by its new name, on no fixed night, and says how it was called', () => {
  const venue = VENUES.find((v) => v.id === 'chill-and-grill');
  for (const lang of LANGS) {
    const html = card(liveMusic.render(lang).main, venue.id);
    assert.ok(html.includes(`<p class="info-card__meta">${esc(ui('music.noFixedNight', lang))}</p>`), lang);
    assert.match(html, /Castaway’s/);
    assert.doesNotMatch(liveMusic.render(lang).main.split('id="music-places"')[0], /Castaway|Chill &amp; Grill/, lang);
    assert.ok(home.render(lang).main.includes(esc(ui('music.noFixedNight', lang))), lang);
  }
});

test('services: valid data, grouped in page order', () => {
  assert.deepEqual(checkEntries('services', SERVICES), []);
  assert.deepEqual(SERVICE_GROUPS, ['urgent', 'health', 'shops', 'money', 'fitness']);
  assert.deepEqual([...new Set(SERVICES.map((s) => s.group))], SERVICE_GROUPS);
  for (const s of SERVICES) if (s.map) assert.ok(['place', 'list', 'spot'].includes(s.map.kind), s.id);
});

test('services: what a visitor needs is there', () => {
  for (const id of ['call-911', 'centro-medico-cabarete', 'bournigal', 'tourist-police', 'dr-jean', 'dentists', 'farmacia-sosua', 'farmacia-carol', 'playero', 'sirena-market', 'banks', 'exchange', 'laundry']) assert.ok(service(id), id);
});

test('services: the gyms of Sosúa, each with its own map, in town in the structured data', () => {
  const gyms = SERVICES.filter((s) => s.group === 'fitness');
  assert.deepEqual(gyms.map((s) => s.id), ['workfit', 'rizz-gym', 'platinums-gym', 'sov-gym']);
  const items = serviceListNode('en').itemListElement.map(({ item }) => item);
  for (const gym of gyms) {
    assert.equal(gym.map.kind, 'place', gym.id);
    const item = items.find((i) => i.name === gym.name.en);
    assert.deepEqual([item['@type'], item.address.addressLocality], ['ExerciseGym', 'Sosúa'], gym.id);
  }
  for (const [lang, word] of [['en', /\bgyms?\b/], ['es', /\bgimnasios?\b/]]) for (const part of ['description', 'lead']) assert.match(ui(`page.services.${part}`, lang), word, `${part}/${lang}`);
});

test('services: 911 comes first and is the only number; phones live on the map, which stays up to date', () => {
  assert.equal(SERVICES[0].id, 'call-911');
  assert.doesNotMatch(JSON.stringify(SERVICES), /\b(809|829|849)\b|\+1/);
  assert.doesNotMatch(JSON.stringify(SERVICES.slice(1)), /\b911\b/);
});

test('the tourist police goes by its current name, POLITUR, wherever it is named', () => {
  for (const lang of LANGS) {
    assert.match(service('tourist-police').text[lang], /POLITUR.*CESTUR.*2021/);
    assert.match(tips.render(lang).main, /POLITUR/);
    assert.doesNotMatch(tips.render(lang).main, /CESTUR/);
  }
});

test('services: the hospital named after Cabarete is in Sosúa, and says so', () => {
  assert.match(service('centro-medico-cabarete').text.es, /A pesar del nombre está en Sosúa/);
  const at = Object.fromEntries(serviceListNode('en').itemListElement.map(({ item }) => [item.name, [item['@type'], item.address.addressLocality]]));
  assert.deepEqual(at['Centro Médico Cabarete'], ['Hospital', 'Sosúa']);
  assert.deepEqual(at['Centro Médico Bournigal'], ['Hospital', 'Puerto Plata']);
  assert.deepEqual(at['Farmacia Sosúa'], ['Pharmacy', 'Sosúa']);
});

test('services: nobody is sent to the public hospital while it is being built', () => {
  for (const lang of LANGS) {
    assert.match(service('centro-medico-cabarete').text[lang], lang === 'en' ? /still being built in October 2026/ : /seguía en obras en octubre de 2026/);
    assert.match(faqsOf('services').find((f) => f.id === 'nearest-hospital').answer[lang], /2026/);
  }
});

test('services page: a heading per group, a card with its anchor per service, maps where there is one', () => {
  for (const lang of LANGS) {
    const { main } = services.render(lang);
    for (const group of SERVICE_GROUPS) assert.ok(main.includes(`${esc(ui(`services.group.${group}`, lang))}</h2>`), `${group}/${lang}`);
    for (const s of SERVICES) {
      const html = card(main, s.id);
      assert.ok(html.includes(esc(t(s.text, lang))), `${s.id}/${lang}`);
      if (s.map) assert.ok(hasMap(html, s.map, t(s.name, lang), lang), `${s.id}/${lang}`);
      else assert.doesNotMatch(html, /<a\b/, s.id);
    }
  }
});

test('services page: it answers hospital, late pharmacy, ATM and groceries', () => {
  assert.deepEqual(faqsOf('services').map((f) => f.id), ['nearest-hospital', 'pharmacy-late', 'atms', 'groceries']);
  assert.match(faqsOf('services').find((f) => f.id === 'pharmacy-late').answer.es, /11 de la noche.*Farmacia Carol/);
});

test('the home page and the tips lead to the services page', () => {
  for (const [lang, title] of [['en', 'Health and services'], ['es', 'Salud y servicios']]) {
    const plan = home.render(lang).main.match(/aria-labelledby="plan-title"[\s\S]*?<\/section>/)[0];
    assert.match(plan, new RegExp(`href="health-and-services/"[\\s\\S]*?${title}`), lang);
    assert.match(tips.render(lang).main, /class="next container"[\s\S]*href="\.\.\/health-and-services\/"/, lang);
  }
});

test('a photo that asks for a credit shows it on the home card too', () => {
  for (const lang of LANGS) {
    const html = home.render(lang).main.match(/href="health-and-services\/"[\s\S]*?<\/a>/)[0];
    assert.match(html, /photo-note[\s\S]*Alub70[\s\S]*CC BY-SA 3\.0/, lang);
  }
});
