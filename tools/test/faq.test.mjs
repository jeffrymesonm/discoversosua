import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FAQS, faqsOf } from '../../src/data/faq.mjs';
import { checkEntries } from '../lib/data-check.mjs';
import { SITE_PAGES } from '../../src/site.mjs';
import { formatUsd } from '../../src/format.mjs';
import { RESTAURANTS } from '../../src/data/restaurants.mjs';
import { VENUES } from '../../src/data/music.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';

test('every question has both languages and its sources', () => {
  assert.deepEqual(checkEntries('faq', FAQS), []);
});

test('every page but the list of posts answers at least one question, and no question is asked twice', () => {
  for (const p of SITE_PAGES) assert.equal(faqsOf(p.id).length > 0, p.id !== 'blog', p.id);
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
  assert.equal(f.answer.en, 'On Wednesday: Castaway’s Clubhouse & Eatery and The Finish Line. On Friday: Hard Rock Cafe Sosúa and Hotel Voramar. On Saturday: Hard Rock Cafe Sosúa, Smiley’s Bar and The Finish Line. Bands change, so check with the place before you go.');
  assert.equal(f.answer.es, 'El miércoles: Castaway’s Clubhouse & Eatery y The Finish Line. El viernes: Hard Rock Cafe Sosúa y Hotel Voramar. El sábado: Hard Rock Cafe Sosúa, Smiley’s Bar y The Finish Line. Las bandas cambian, así que confirma con el lugar antes de ir.');
  for (const v of VENUES) assert.ok(f.answer.en.includes(v.name), v.name);
});

test('excursion answers carry every price of the data', () => {
  for (const e of EXCURSIONS) {
    const f = FAQS.find((x) => x.id === `price-${e.id}`);
    assert.ok(f, e.id);
    const prices = e.boats ? e.boats.flatMap((b) => [b.usd, b.extraUsd]) : e.prices.map((p) => p.usd);
    for (const usd of prices) for (const lang of ['en', 'es']) assert.ok(f.answer[lang].includes(formatUsd(usd)), `${e.id} ${usd} ${lang}`);
  }
});

test('getting-around answers give no fares yet', () => {
  for (const f of faqsOf('getting-around')) assert.doesNotMatch(`${f.answer.en} ${f.answer.es}`, /\$/, f.id);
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
