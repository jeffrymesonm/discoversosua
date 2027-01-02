import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from '../build.mjs';
import { ROOT } from '../lib/image-size.mjs';
import { ACTIVITIES } from '../../src/data/activities.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { POSTS, postPageId } from '../../src/data/blog/index.mjs';
import { OWN_PAGES, activityPageId, excursionPageId, ownPageOf, ownPageProblems } from '../../src/data/own-pages/index.mjs';
import { formatUsd } from '../../src/format.mjs';
import { BOOKING_WHATSAPP, LANGS, ORIGIN, pageFile, pagePath, relativeHref } from '../../src/site.mjs';
import { plain } from '../../src/rich-text.mjs';
import { ui } from '../../src/i18n/ui.mjs';

/** Every excursion and every activity has a page of its own, in both languages. */
let outDir;
const page = (id, lang) => fs.readFileSync(path.join(outDir, pageFile(id, lang)), 'utf8');
const unescape = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
const mainOf = (id, lang) => page(id, lang).match(/<main[\s\S]*<\/main>/)[0];
const cardOf = (id, lang) => mainOf(id, lang).match(/<section class="own__card card"[\s\S]*?<\/section>/)?.[0];
const nodes = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];

/** Runs a check on every own page, in both languages. */
const each = (check) => { for (const { id } of OWN_PAGES) for (const lang of LANGS) check(ownPageOf(id), lang, `${id}/${lang}`); };

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'own-pages-'));
  build({ root: ROOT, outDir });
});

test('each excursion and each activity has its page, and none is left over', () => {
  assert.deepEqual(ownPageProblems(), []);
  for (const id of [...EXCURSIONS.map(excursionPageId), ...ACTIVITIES.map(activityPageId)]) for (const lang of LANGS) assert.ok(page(id, lang), `${id}/${lang}`);
  assert.equal(new Set(OWN_PAGES.map((p) => p.id)).size, OWN_PAGES.length);
});

test('each one opens with the name and the text of its card in the list, next to its photo', () => {
  each((own, lang, label) => {
    const main = unescape(mainOf(own.id, lang));
    assert.ok(main.includes(`data-words>${own.name[lang]}</h1>`), label);
    assert.ok(main.includes(`<p class="page-hero__lead">${(own.excursion ? own.excursion.summary : own.activity.body)[lang]}</p>`), label);
    if (own.excursion) assert.ok(main.includes(`<p>${own.activity.body[lang]}</p>`), label);
    assert.match(main, /<div class="page-hero__frame[^>]*>\s*<(img|picture|span class="art")/, label);
  });
});

test('titles and descriptions fit in a search result, and no two are the same', () => {
  const seen = new Set(POSTS.flatMap((p) => LANGS.map((lang) => p.title[lang])));
  each((own, lang, label) => {
    assert.ok(own.title[lang].length <= 60, `${label} title: ${own.title[lang].length}`);
    assert.ok(own.description[lang].length >= 100 && own.description[lang].length <= 160, `${label} description: ${own.description[lang].length}`);
    for (const text of [own.title[lang], own.description[lang]]) {
      assert.ok(!seen.has(text), `${label}: ${text}`);
      seen.add(text);
    }
    assert.match(own.slug[lang], /^[a-z0-9]+(-[a-z0-9]+)*$/, label);
  });
});

test('each one says at least three things that are good to know, each starting in bold', () => {
  each((own, lang, label) => {
    assert.ok(own.know.length >= 3, label);
    const main = unescape(mainOf(own.id, lang));
    for (const point of own.know) {
      assert.match(point[lang], /^\*\*[^*]+\*\*/, label);
      assert.ok(main.replace(/<[^>]+>/g, '').includes(plain(point[lang])), `${label}: ${point[lang]}`);
    }
  });
});

test('the page of an excursion has its whole price table and how to book it', () => {
  for (const e of EXCURSIONS) for (const lang of LANGS) {
    const id = excursionPageId(e);
    const main = mainOf(id, lang);
    for (const usd of e.boats ? e.boats.flatMap((b) => [b.usd, b.extraUsd]) : e.prices.flatMap((p) => [p.usd, p.optionUsd].filter(Boolean))) assert.ok(main.includes(`${formatUsd(usd)}</td>`), `${id}/${lang}: ${usd}`);
    const card = cardOf(id, lang);
    for (const fact of e.facts) assert.ok(unescape(card).includes(`<li>${fact[lang]}</li>`), `${id}/${lang}`);
    if (e.booking) {
      assert.ok(card.includes(`<a class="btn btn--primary" href="${e.booking.url[lang]}"`), lang);
      assert.doesNotMatch(main, /wa\.me|#book"/, lang);
    } else {
      assert.ok(card.includes(`<a class="btn btn--primary" href="${relativeHref(id, lang, 'excursions', lang)}?excursion=${e.id}#book"`), `${id}/${lang}`);
      assert.ok(card.includes(`href="${BOOKING_WHATSAPP.url}?text=`), `${id}/${lang}`);
      assert.ok(page('excursions', lang).includes(`<option value="${e.name.es}" data-id="${e.id}">`), `${id}/${lang}`);
    }
  }
});

test('the page of an activity has where, when and what it costs, and how to book it', () => {
  for (const a of ACTIVITIES.filter((x) => !x.excursion && !x.page)) for (const lang of LANGS) {
    const id = activityPageId(a);
    const card = cardOf(id, lang);
    if (a.glance) assert.deepEqual([...unescape(card).matchAll(/<dd>([^<]+)<\/dd>/g)].map((m) => m[1]), [a.glance.where, a.glance.when, a.glance.cost].map((x) => x[lang]), `${id}/${lang}`);
    if (a.booking) assert.ok(card.includes(`<a class="btn btn--primary" href="${a.booking.url[lang]}"`), `${id}/${lang}`);
    assert.equal(Boolean(card?.includes('btn--soon')), a.bookable && !a.booking, `${id}/${lang}`);
    if (!a.glance && !a.bookable) assert.equal(card, undefined, `${id}/${lang}`);
  }
});

test('the lists and the home page lead to them', () => {
  for (const lang of LANGS) {
    for (const e of EXCURSIONS) {
      assert.ok(page('excursions', lang).includes(`<a href="${relativeHref('excursions', lang, excursionPageId(e), lang)}">`), e.id);
      assert.ok(page('home', lang).includes(`href="${relativeHref('home', lang, excursionPageId(e), lang)}"`), e.id);
    }
    for (const a of ACTIVITIES) {
      const card = page('activities', lang).match(new RegExp(`<article class="info-card card" id="${a.id}"[\\s\\S]*?</article>`))[0];
      assert.equal(card.split(`href="${relativeHref('activities', lang, activityPageId(a), lang)}"`).length - 1, 2, `${a.id}/${lang}: the title and the button`);
    }
  }
});

test('each one leads to its articles, to three others and back to its list, and has no form', () => {
  each((own, lang, label) => {
    const main = mainOf(own.id, lang);
    assert.ok(own.posts.length >= 1, label);
    for (const post of own.posts) assert.ok(main.includes(`class="post-card__link" href="${relativeHref(own.id, lang, postPageId(post), lang)}"`), `${label}: ${post}`);
    const more = main.match(/<section class="block container" id="more"[\s\S]*?<\/section>/)[0];
    const links = [...more.matchAll(/class="post-card__link" href="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(links).size, 3, label);
    assert.ok(!links.includes('./'), label);
    for (const a of ACTIVITIES.filter((x) => x.closed)) assert.ok(!links.includes(relativeHref(own.id, lang, activityPageId(a), lang)), label);
    const list = own.id.split('/')[0];
    assert.ok(main.includes(`<li><a href="${relativeHref(own.id, lang, list, lang)}">${ui(`nav.${list}`, lang)}</a></li>`), label);
    assert.doesNotMatch(main, /<form\b/, label);
  });
});

test('search engines learn what each page is about: the trip with its price, or the place', () => {
  each((own, lang, label) => {
    const graph = nodes(page(own.id, lang));
    const url = `${ORIGIN}${pagePath(own.id, lang)}`;
    const webPage = graph.find((n) => n['@type'] === 'WebPage');
    const thing = graph.find((n) => n['@id'] === webPage.mainEntity?.['@id']);
    assert.equal(webPage.url, url, label);
    if (!own.excursion && !own.place) return assert.equal(webPage.mainEntity, undefined, label);
    assert.equal(thing?.['@type'], own.excursion ? 'TouristTrip' : own.place, label);
    assert.equal(thing.url, url, label);
    assert.equal(thing.name, own.name[lang], label);
    if (own.excursion) assert.equal(thing.offers.lowPrice, own.excursion.from.usd, label);
  });
});

test('llms.txt gives the address of each one', () => {
  const llms = fs.readFileSync(path.join(outDir, 'llms.txt'), 'utf8');
  each((own, lang, label) => assert.ok(llms.includes(`${ORIGIN}${pagePath(own.id, lang)}`), label));
});
