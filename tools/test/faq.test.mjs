import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FAQS, faqsOf } from '../../src/data/faq.mjs';
import { checkEntries } from '../lib/data-check.mjs';
import { SITE_PAGES } from '../../src/site.mjs';
import { formatUsd } from '../../src/format.mjs';
import { RESTAURANTS } from '../../src/data/restaurants.mjs';
import { VENUES } from '../../src/data/music.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { BUSES } from '../../src/data/buses.mjs';
import { ownPageOf } from '../../src/data/own-pages/index.mjs';

test('every question has both languages and its sources', () => {
  assert.deepEqual(checkEntries('faq', FAQS), []);
});

test('every page but the list of posts, those of each excursion and activity, "About us" and the privacy policy answers at least one question, and no question is asked twice', () => {
  for (const p of SITE_PAGES) assert.equal(faqsOf(p.id).length > 0, !ownPageOf(p.id) && !['blog', 'about', 'privacy'].includes(p.id), p.id);
  for (const lang of ['en', 'es']) {
    const questions = FAQS.map((f) => f.question[lang]);
    assert.equal(new Set(questions).size, questions.length, lang);
  }
});

test('questions read as questions in each language', () => {
  for (const f of FAQS) {
    assert.match(f.question.en, /^[A-Z].*\?$/, f.id);
    assert.match(f.question.es, /^¿.*\?$/, f.id);
    for (const lang of ['en', 'es']) assert.match(f.answer[lang], /[.!]$/, `${f.id}.${lang}`);
  }
});

test('the best-restaurants answer names the five and says where the ranking comes from', () => {
  const f = FAQS.find((x) => x.id === 'best-restaurants');
  for (const r of RESTAURANTS) assert.ok(f.answer.en.includes(r.name) && f.answer.es.includes(r.name), r.name);
  assert.match(f.answer.en, /Based on Restaurant Guru and local food guides/);
  assert.match(f.answer.en, /\(Mexican and international\)/);
  assert.match(f.answer.en, /\(seafood\)/);
});

test('the live music answer names every place under its day, and says to check first', () => {
  const f = FAQS.find((x) => x.id === 'where-live-music');
  assert.equal(f.answer.en, 'On Wednesday: The Finish Line. On Friday: Hard Rock Cafe Sosúa and Hotel Voramar. On Saturday: Hard Rock Cafe Sosúa, Smiley’s Bar and The Finish Line. Some nights, on no fixed day: Chill & Grill. Bands change, so check with the place before you go.');
  assert.equal(f.answer.es, 'El miércoles: The Finish Line. El viernes: Hard Rock Cafe Sosúa y Hotel Voramar. El sábado: Hard Rock Cafe Sosúa, Smiley’s Bar y The Finish Line. Algunas noches, sin día fijo: Chill & Grill. Las bandas cambian, así que confirma con el lugar antes de ir.');
  for (const v of VENUES) assert.ok(f.answer.en.includes(v.name), v.name);
});

test('excursion answers carry every price of the data', () => {
  for (const e of EXCURSIONS) {
    const f = FAQS.find((x) => x.id === `price-${e.id}`);
    assert.ok(f, e.id);
    const prices = e.boats ? e.boats.flatMap((b) => [b.usd, b.extraUsd]) : e.prices.flatMap((p) => [p.usd, ...(p.optionUsd ? [p.optionUsd] : [])]);
    for (const usd of prices) for (const lang of ['en', 'es']) assert.ok(f.answer[lang].includes(formatUsd(usd)), `${e.id} ${usd} ${lang}`);
  }
});

/** The answer of a question of getting around. */
const ride = (id, lang) => faqsOf('getting-around').find((f) => f.id === id).answer[lang];

test('an answer with an old fare gives its date and says that it may cost more today', () => {
  for (const f of faqsOf('getting-around')) {
    if (/2020/.test(f.answer.es)) assert.match(f.answer.es, /hoy puede costar más/, f.id);
    if (/2020/.test(f.answer.en)) assert.match(f.answer.en, /may cost more today/, f.id);
  }
});

test('the buses to Santo Domingo leave every 30 minutes, as the answer says', () => {
  const [bus] = BUSES.destinations;
  const at = bus.departures.map((row) => Number(row.slice(0, 2)) * 60 + Number(row.slice(3, 5)));
  assert.ok(at.slice(1).every((time, i) => time - at[i] === 30));
});

test('getting around answers how much it costs, at what time it leaves and whether to book', () => {
  assert.equal(ride('sosua-to-puerto-plata', 'es'), 'En carro público, por RD$100 por persona de día y RD$120 de noche (desde las 6:00 PM). En Sosúa se toma en la carretera principal, frente a la estación de gasolina Texaco. Precios navideños de la lista de los choferes, válidos del 9 de diciembre de 2026 al 1 de enero de 2027. También pasan guaguas, y con Caribe Tours cuesta RD$50.');
  assert.match(ride('sosua-to-cabarete', 'es'), /junio de 2020.*RD\$30 por persona/);
  assert.equal(ride('caribe-tours-santo-domingo', 'en'), 'Every 30 minutes from 4:50 AM to 6:20 PM, 28 departures a day to the 27 de Febrero terminal, for RD$600–650. The ones that leave at 50 minutes past the hour take the bypass and arrive about an hour sooner. Times from the Caribe Tours website, looked up on December 22, 2026.');
  assert.match(ride('caribe-tours-santiago', 'es'), /^RD\$250 con Caribe Tours\..*Canabacoa \(28 salidas al día, de 4:50 AM a 6:20 PM\)/);
  assert.match(ride('caribe-tours-book', 'es'), /^No hace falta reservar\..*15 minutos antes/);
  assert.match(ride('car-to-airport', 'es'), /te dejan en el peaje.*RD\$60 por persona, de día y de noche/);
});

test('the questions every visitor asks before flying are answered, each on its page', () => {
  const pages = { 'e-ticket': 'tips', visa: 'tips', 'is-it-safe': 'tips', 'plug-adapter': 'tips', tipping: 'tips', 'closest-airport': 'getting-around', 'best-time-to-dive': 'activities' };
  for (const [id, pageId] of Object.entries(pages)) assert.equal(FAQS.find((f) => f.id === id)?.page, pageId, id);
});

test('the safety answer does not play down what the governments it cites say', () => {
  const f = FAQS.find((x) => x.id === 'is-it-safe');
  assert.match(f.answer.en, /violent crime/);
  assert.match(f.answer.es, /delitos violentos/);
  assert.match(f.answer.en, /911/);
});
