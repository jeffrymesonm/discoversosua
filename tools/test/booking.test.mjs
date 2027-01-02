import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { build } from '../build.mjs';
import { checkOutput } from '../lib/output-check.mjs';
import { excursionListNode } from '../lib/schema.mjs';
import { ROOT } from '../lib/image-size.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { excursionPageId } from '../../src/data/own-pages/index.mjs';
import { BOOKING_WHATSAPP, BRAND, CONTACT_FORM, EMAIL, LANGS, ORIGIN, pageFile, pagePath, relativeHref } from '../../src/site.mjs';

const SOURCE = fs.readFileSync(path.join(ROOT, 'assets/js/booking.js'), 'utf8');
const OURS = ['city-tour', 'punta-rusia', 'damajagua', 'horseback'];
let outDir;
const page = (id, lang) => fs.readFileSync(path.join(outDir, pageFile(id, lang)), 'utf8');
const cardOf = (id, lang) => page('excursions', lang).match(new RegExp(`<article class="trip card" id="${id}"[\\s\\S]*?</article>`))[0];
const formOf = (lang) => page('excursions', lang).match(/<form class="contact[\s\S]*?<\/form>/)[0];

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'booking-build-'));
  build({ root: ROOT, outDir });
});

test('every excursion but the catamaran is booked with the guide', () => {
  assert.deepEqual(EXCURSIONS.filter((e) => !e.booking).map((e) => e.id), OURS);
  assert.equal(EXCURSIONS.find((e) => e.id === 'catamaran').booking.site, 'Pop Catamaran Tours');
  for (const lang of LANGS) assert.doesNotMatch(page('excursions', lang), /caribbeansgtransferstours\.com/, lang);
});

test('their cards lead to the form, to WhatsApp with the excursion already named, and to the email', () => {
  for (const lang of LANGS) for (const id of OURS) {
    const e = EXCURSIONS.find((x) => x.id === id);
    const card = cardOf(id, lang);
    assert.ok(card.includes(`<a class="btn btn--primary" href="#book" data-book="${e.name.es}">`), `${lang}: ${id}`);
    const [, url] = card.match(/<a class="btn btn--secondary" href="([^"]+)" rel="noopener">WhatsApp/) ?? [];
    assert.ok(url?.startsWith(`${BOOKING_WHATSAPP.url}?text=`), `${lang}: ${id}`);
    const text = new URL(url).searchParams.get('text');
    assert.ok(text.includes(e.name[lang]) && text.includes(BRAND), `${lang}: ${text}`);
    assert.ok(card.includes(`href="mailto:${EMAIL}"`), `${lang}: ${id}`);
  }
});

test('the catamaran keeps its own site: no form, no WhatsApp', () => {
  for (const lang of LANGS) {
    assert.doesNotMatch(cardOf('catamaran', lang), /wa\.me|mailto:|#book/, lang);
    assert.doesNotMatch(formOf(lang), /catamar/i, lang);
  }
});

test('the form asks for the excursion, the people, the day, the name and the email, and works without JavaScript', () => {
  for (const lang of LANGS) {
    const form = formOf(lang);
    assert.ok(form.includes(`action="${CONTACT_FORM}" method="post"`), lang);
    const asked = [...form.matchAll(/<(?:input|select|textarea)[^>]* id="([^"]+)" name="([^"_]+)"[^>]*>/g)];
    assert.deepEqual(asked.map((m) => m[2]), ['excursion', 'personas', 'dia', 'name', 'email'], lang);
    for (const [tag, id, name] of asked) {
      assert.match(tag, / required/, `${lang}: ${name}`);
      assert.ok(form.includes(`<label class="contact__label" for="${id}">`), `${lang}: ${name}`);
    }
    assert.match(form, /name="personas" type="number" min="1"/);
    assert.match(form, /name="dia" type="date"/);
    assert.match(form, /name="email" type="email"/);
    // The user reads the emails in Spanish, whatever the language of the visitor.
    assert.deepEqual([...form.matchAll(/<option value="([^"]*)"/g)].map((m) => m[1]), ['', ...OURS.map((id) => EXCURSIONS.find((e) => e.id === id).name.es)], lang);
    assert.ok(form.includes(`name="subject" value="Reserva de excursión desde ${BRAND} (${lang.toUpperCase()})"`), lang);
    assert.ok(form.includes(`href="${relativeHref('excursions', lang, 'privacy', lang)}#data-we-receive"`), lang);
    for (const script of ['booking', 'contact']) assert.match(page('excursions', lang), new RegExp(`assets/js/${script}\\.js\\?v=`), lang);
  }
});

test('next to the form, the WhatsApp number and the email can be read', () => {
  for (const lang of LANGS) {
    const section = page('excursions', lang).match(/<section[^>]* id="book"[\s\S]*?<\/section>/)[0];
    assert.ok(section.includes(BOOKING_WHATSAPP.number) && section.includes(`>${EMAIL}</a>`), lang);
    assert.equal(BOOKING_WHATSAPP.url.split('/').pop(), BOOKING_WHATSAPP.number.replace(/\D/g, ''));
  }
});

test('search engines and assistants learn where each excursion is booked', () => {
  const offers = Object.fromEntries(excursionListNode('es').itemListElement.map(({ item }) => [EXCURSIONS.find((e) => item.url === `${ORIGIN}${pagePath(excursionPageId(e), 'es')}`).id, item.offers.url]));
  for (const id of OURS) assert.equal(offers[id], `${ORIGIN}${pagePath('excursions', 'es')}#book`);
  assert.match(offers.catamaran, /^https:\/\/popcatamarantours\.com\/es\//);
  const llms = fs.readFileSync(path.join(outDir, 'llms.txt'), 'utf8');
  assert.equal(llms.split(`Book it with the form at ${ORIGIN}/excursions/#book, on WhatsApp (${BOOKING_WHATSAPP.number}) or by email (${EMAIL}).`).length - 1, OURS.length);
  assert.doesNotMatch(llms, /caribbeansgtransferstours\.com/);
});

test('the policy tells what the booking form and WhatsApp receive', () => {
  for (const [lang, words] of [['en', [/which one, the day and how many people/, /your phone number/]], ['es', [/cuál, el día y cuántas personas/, /tu número de teléfono/]]]) {
    const policy = page('privacy', lang);
    for (const word of words) assert.match(policy, word, lang);
    assert.ok(policy.includes(`href="${relativeHref('privacy', lang, 'excursions', lang)}#book"`), lang);
    assert.ok(policy.includes('href="https://www.whatsapp.com/legal/privacy-policy"'), lang);
  }
});

test('the WhatsApp of the excursions passes the last check, with or without a message, and no other number does', () => {
  const ok = '<!doctype html>\n<meta charset="utf-8"><h1>A</h1>';
  const problems = (href) => checkOutput('a.html', `${ok}<a href="${href}">x</a>`, () => true).length;
  for (const good of [BOOKING_WHATSAPP.url, `${BOOKING_WHATSAPP.url}?text=Hi`]) assert.equal(problems(good), 0, good);
  for (const bad of [`${BOOKING_WHATSAPP.url}0`, `${BOOKING_WHATSAPP.url}0?text=Hi`, 'https://wa.me/18095550000']) assert.equal(problems(bad), 1, bad);
});

/** Runs assets/js/booking.js in a fake browser on the evening of 5 January 2027, local time. */
function run(search = '') {
  const options = [['', null], ['City Tour', 'city-tour'], ['Cabalgata', 'horseback']].map(([value, id]) => ({ value, getAttribute: () => id }));
  const [excursion, day] = [{ value: '', options }, { min: '' }];
  const buttons = ['City Tour', 'Cabalgata'].map((name) => ({
    getAttribute: () => name,
    addEventListener(type, listener) { this.click = listener; },
  }));
  const document = {
    querySelector: (s) => ({ '[data-booking-excursion]': excursion, '[data-booking-day]': day })[s],
    querySelectorAll: () => buttons,
  };
  const Date = class { getFullYear() { return 2027; } getMonth() { return 0; } getDate() { return 5; } };
  vm.runInContext(SOURCE, vm.createContext({ document, Date, window: { location: { search } } }));
  return { excursion, day, buttons };
}

test('the button of a card chooses its excursion in the form', () => {
  const { excursion, buttons } = run();
  assert.equal(excursion.value, '');
  buttons[1].click();
  assert.equal(excursion.value, 'Cabalgata');
});

test('whoever comes from the page of an excursion finds it chosen, and an unknown one chooses none', () => {
  assert.equal(run('?excursion=horseback').excursion.value, 'Cabalgata');
  assert.equal(run('?utm_source=x&excursion=city-tour').excursion.value, 'City Tour');
  for (const search of ['?excursion=nope', '?excursion=', '?other=horseback']) assert.equal(run(search).excursion.value, '', search);
});

test('no day before today, the visitor’s own today, can be asked for', () => {
  assert.equal(run().day.min, '2027-01-05');
});
