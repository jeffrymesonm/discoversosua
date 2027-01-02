import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from '../build.mjs';
import { ROOT } from '../lib/image-size.mjs';
import { ACTIVITIES } from '../../src/data/activities.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { FAQS } from '../../src/data/faq.mjs';
import { POSTS } from '../../src/data/blog/index.mjs';
import { formatUsd } from '../../src/format.mjs';
import { activityPageId } from '../../src/data/own-pages/index.mjs';
import { LANGS, ORIGIN, pageFile, pagePath, relativeHref } from '../../src/site.mjs';
import { ui } from '../../src/i18n/ui.mjs';

/**
 * The page that answers "what to do in Sosúa": a list to read at a glance, the things to do in
 * town, the day trips and, last, what can be booked.
 */
let outDir;
const page = (id, lang) => fs.readFileSync(path.join(outDir, pageFile(id, lang)), 'utf8');
const unescape = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const nodes = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const listed = ACTIVITIES.filter((a) => a.glance);
const glance = (lang) => unescape(page('activities', lang).match(/<section[^>]*aria-labelledby="activities-glance"[\s\S]*?<\/section>/)?.[0] ?? '');

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'things-'));
  build({ root: ROOT, outDir });
});

test('the list has at least fifteen things to do, and the title says how many', () => {
  assert.ok(listed.length >= 15, `${listed.length}`);
  for (const lang of LANGS) assert.match(ui('page.activities.title', lang), new RegExp(`\\b${listed.length}\\b`), lang);
});

test('the page goes from the list to the town, the day trips and what can be booked', () => {
  for (const lang of LANGS) {
    const html = page('activities', lang);
    const at = ['activities-glance', 'activities-discover', 'activities-trips', 'activities-book'].map((id) => html.indexOf(`id="${id}"`));
    assert.ok(at.every((i) => i > 0), `${lang}: ${at}`);
    assert.deepEqual(at, [...at].sort((a, b) => a - b), lang);
  }
});

test('the list says of each thing where it is, when to go and what it costs, and leads to its page', () => {
  for (const lang of LANGS) {
    const table = glance(lang);
    const rows = [...table.matchAll(/<tr><th scope="row"><a href="([^"]+)">([^<]+)<\/a><\/th>((?:<td[^>]*>[^<]+<\/td>){3})<\/tr>/g)];
    assert.deepEqual(rows.map((r) => r[1]), listed.map((a) => relativeHref('activities', lang, activityPageId(a), lang)), lang);
    assert.ok(rows.length, lang);
    rows.forEach((r, i) => {
      assert.equal(r[2], listed[i].name[lang]);
      assert.ok(r[3].includes(listed[i].glance.where[lang]) && r[3].includes(listed[i].glance.when[lang]), listed[i].id);
    });
  }
});

test('the only prices of the list are those of the guide’s own excursions and the lowest of the horse ranch', () => {
  for (const lang of LANGS) {
    const table = glance(lang);
    const prices = [...table.matchAll(/US\$[\d,.]+\d/g)].map((m) => m[0]);
    const trips = listed.filter((a) => a.excursion).map((a) => EXCURSIONS.find((e) => e.id === a.excursion));
    assert.ok(trips.length, lang);
    assert.deepEqual(prices, [...trips.map((e) => formatUsd(e.from.usd)), 'US$50'], lang);
  }
});

test('an activity that is an excursion shows its photo and leads to its prices', () => {
  assert.deepEqual(new Set(ACTIVITIES.filter((a) => a.excursion).map((a) => a.excursion)), new Set(EXCURSIONS.map((e) => e.id)));
  for (const a of ACTIVITIES.filter((x) => x.excursion)) {
    const card = page('activities', 'en').match(new RegExp(`<article class="info-card card" id="${a.id}"[\\s\\S]*?</article>`))[0];
    assert.ok(card.includes(EXCURSIONS.find((e) => e.id === a.excursion).photo.src), a.id);
    assert.ok(card.includes(`href="${relativeHref('activities', 'en', `excursions/${a.excursion}`, 'en')}"`), a.id);
  }
});

test('the structured data has the same list, in the same order', () => {
  for (const lang of LANGS) {
    const list = nodes(page('activities', lang)).find((n) => n['@type'] === 'ItemList');
    assert.ok(list, lang);
    assert.equal(list.name, ui('page.activities.h1', lang));
    assert.equal(list.numberOfItems, listed.length);
    assert.deepEqual(list.itemListElement.map((x) => [x['@type'], x.position, x.name, x.description, x.url]),
      listed.map((a, i) => ['ListItem', i + 1, a.name[lang], a.body[lang], `${ORIGIN}${pagePath(activityPageId(a), lang)}`]));
  }
});

test('llms.txt says of each thing where, when and what it costs, as the page does', () => {
  const llms = fs.readFileSync(path.join(outDir, 'llms.txt'), 'utf8');
  const costs = [...glance('en').matchAll(/<td[^>]*>([^<]+)<\/td><\/tr>/g)].map((m) => m[1]);
  assert.equal(costs.length, listed.length);
  listed.forEach((a, i) => {
    const line = llms.split('\n').find((l) => l.startsWith(`- ${a.name.en}`) && l.includes(a.body.en));
    assert.ok(line?.includes(`Where: ${a.glance.where.en}. When: ${a.glance.when.en}. Cost: ${costs[i]}.`), a.id);
  });
});

test('the home page keeps its guide short: no day trips among the activities', () => {
  const trips = ACTIVITIES.filter((a) => a.trip);
  assert.ok(trips.length >= 5);
  for (const lang of LANGS) for (const a of trips) if (!a.excursion) assert.ok(!page('home', lang).includes(`href="${relativeHref('home', lang, activityPageId(a), lang)}"`), a.id);
});

test('the questions people ask about what to do are answered on this page', () => {
  for (const id of ['best-things-to-do', 'with-children', 'when-it-rains', 'free-things', 'without-diving', 'cable-car']) assert.equal(FAQS.find((f) => f.id === id)?.page, 'activities', id);
  const best = FAQS.find((f) => f.id === 'best-things-to-do');
  assert.match(best.question.en, /things to do in Sosúa\?$/);
});

test('nobody is sent to the cable car, closed since June 2024', () => {
  const f = FAQS.find((x) => x.id === 'cable-car');
  assert.match(f.answer.en, /^No\..*June 2024/);
  assert.match(f.answer.es, /^No\..*junio de 2024/);
  assert.ok(f.sources.filter((s) => s.url).length >= 2);
});

test('five articles go deeper: beaches, children, rain, three days and Damajagua', () => {
  for (const id of ['beaches', 'with-kids', 'rainy-days', 'three-days', 'damajagua']) {
    const post = POSTS.find((p) => p.id === id);
    assert.ok(post, id);
    assert.equal(post.published, '2026-12-27', id);
    assert.ok(post.pages.includes('activities'), id);
    assert.ok(post.faqs.length >= 2, id);
  }
});

test('the Damajagua article gives the rules of the park, the age and the last tour, and leads to the excursion', () => {
  const text = JSON.stringify(POSTS.find((p) => p.id === 'damajagua'));
  assert.match(text, /2004/);
  assert.match(text, /life jacket/);
  assert.match(text, /publishes no price list/);
  assert.match(text, /minimum age is 12/);
  assert.match(text, /edad mínima es de 12 años/);
  assert.match(text, /last tour leaves at 3 PM/);
  assert.match(text, /último tour sale a las 3 PM/);
  assert.match(text, /page:excursions\/damajagua/);
});

test('nothing on the site gives another age for Damajagua', () => {
  for (const f of fs.readdirSync(outDir, { recursive: true }).map(String).filter((x) => /\.(html|txt|xml)$/.test(x))) {
    assert.doesNotMatch(fs.readFileSync(path.join(outDir, f), 'utf8'), /from about 8|unos 8 años|8 years|8 or more|8 o más según/, f);
  }
});

test('with the drought, every text about Damajagua says that only the route of 7 falls is open', () => {
  // Until the user says that the routes of 12 and 27 are open again: then this test goes too.
  for (const pageId of ['activities', 'excursions', 'excursions/damajagua', 'blog/damajagua']) {
    assert.match(page(pageId, 'en'), /drought/, pageId);
    assert.match(page(pageId, 'es'), /sequía/, pageId);
  }
  for (const f of fs.readdirSync(outDir, { recursive: true }).map(String).filter((x) => /\.(html|txt|xml)$/.test(x))) {
    assert.doesNotMatch(fs.readFileSync(path.join(outDir, f), 'utf8'), /routes of 7, 12|rutas de 7, 12|12 or 27 if|12 o la de 27 si/, f);
  }
});

test('an activity that is an excursion leads to its page, and that page to its article', () => {
  for (const lang of LANGS) {
    const card = page('activities', lang).match(/<article class="info-card card" id="damajagua"[\s\S]*?<\/article>/)[0];
    assert.ok(card.includes(`href="${relativeHref('activities', lang, 'excursions/damajagua', lang)}"`), lang);
    assert.match(page('excursions/damajagua', lang), /href="[^"]*blog\/[^"]*damajagua[^"]*\/"/);
  }
});

test('on a phone each row of the table is stacked with its labels, so the cost is never out of sight', () => {
  for (const lang of LANGS) {
    const labels = ['Where', 'When', 'Cost'].map((name) => ui(`activities.glance${name}`, lang));
    const wrap = page('activities', lang).match(/<div class="table-wrap card glance"[\s\S]*?<\/table>/)?.[0];
    assert.ok(wrap, lang);
    const rows = wrap.match(/<tr><th scope="row">.*?<\/tr>/g) ?? [];
    assert.equal(rows.length, ACTIVITIES.filter((a) => a.glance).length, lang);
    for (const row of rows) assert.deepEqual([...row.matchAll(/<td data-label="([^"]+)">/g)].map((m) => m[1]), labels, row);
  }
  const css = fs.readFileSync(path.join(ROOT, 'assets/css/styles.css'), 'utf8');
  assert.match(css, /@media \(max-width: 767px\) {\s*\.glance [^@]*\.glance td::before {[^}]*content: attr\(data-label\)/);
});

test('what is closed is neither on the list nor on the home page, and Castillo Mundo King is gone', () => {
  assert.ok(ACTIVITIES.some((a) => a.closed));
  for (const a of ACTIVITIES.filter((x) => x.closed)) for (const lang of LANGS) {
    assert.ok(!glance(lang).includes(`href="${relativeHref('activities', lang, activityPageId(a), lang)}"`), a.id);
    assert.ok(!page('home', lang).includes(`href="${relativeHref('home', lang, activityPageId(a), lang)}"`), a.id);
  }
  for (const f of fs.readdirSync(outDir, { recursive: true }).map(String).filter((x) => /\.(html|txt|xml)$/.test(x))) {
    assert.doesNotMatch(fs.readFileSync(path.join(outDir, f), 'utf8'), /mundo.?king|\bcastle|castillo/i, f);
  }
});
