import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from '../build.mjs';
import { ROOT } from '../lib/image-size.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { MEDIA } from '../../src/data/media.mjs';
import { EMAIL, LANGS, PAGES, SITE_PAGES, pageFile, relativeHref } from '../../src/site.mjs';

let outDir;
const page = (id, lang) => fs.readFileSync(path.join(outDir, pageFile(id, lang)), 'utf8');
const mainOf = (lang) => page('about', lang).match(/<main[\s\S]*<\/main>/)[0];
const TITLE = { en: 'About us', es: 'Quiénes somos' };

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'about-build-'));
  build({ root: ROOT, outDir });
});

test('the guide says who makes it, on its own page in each language', () => {
  for (const lang of LANGS) {
    assert.match(mainOf(lang), new RegExp(`<h1[^>]*>${TITLE[lang]}</h1>`));
    assert.match(mainOf(lang), /Discover Cabarete Sosúa/);
    assert.ok(mainOf(lang).includes(EMAIL) && mainOf(lang).includes(`href="${relativeHref('about', lang, 'home', lang)}#contact"`), lang);
  }
});

test('the footer of every page leads to it, and the menu does not', () => {
  assert.ok(!PAGES.some((p) => p.id === 'about'));
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const html = page(p.id, lang);
    const link = html.slice(html.indexOf('<footer')).match(new RegExp(`<a class="footer-link" href="([^"]*)">(?:(?!</a>)[\\s\\S])*<span>${TITLE[lang]}</span></a>`));
    assert.equal(link?.[1], relativeHref(p.id, lang, 'about', lang), `${p.id}/${lang}`);
  }
});

test('it says that the guide is a partner of the company that books the catamaran and of SG Caribbean', () => {
  const companies = ['SG Caribbean', ...new Set(EXCURSIONS.filter((e) => e.booking).map((e) => e.booking.site))];
  assert.equal(companies.length, 2);
  for (const lang of LANGS) {
    const partners = mainOf(lang).match(/<section id="partners"[\s\S]*?<\/section>/)[0];
    for (const company of companies) assert.ok(partners.includes(`>${company}</a>`), `${lang}: ${company}`);
    assert.match(partners, { en: /We are partners of/, es: /Estamos asociados a/ }[lang]);
  }
});

test('it credits every photo whose license asks for it, once, with links to the photo and the license', () => {
  const photos = [...new Map(MEDIA.filter((m) => m.credit.licenseUrl).map((m) => [m.credit.url, m.credit])).values()];
  assert.ok(photos.length > 5);
  const encoded = (url) => url.replaceAll('(', '%28').replaceAll(')', '%29');
  for (const lang of LANGS) {
    const credits = mainOf(lang).match(/<section id="photo-credits"[\s\S]*?<\/section>/)?.[0] ?? '';
    for (const { url, author, license, licenseUrl } of photos) {
      const link = `<a href="${encoded(url)}" rel="noopener">${author}</a>, <a href="${licenseUrl}" rel="noopener">${license}</a>`;
      assert.equal(credits.split(link).length, 2, `${lang}: ${author} ${url}`);
    }
    assert.equal(credits.match(/<li>/g).length, photos.length, lang);
  }
});

test('the footer of every page leads to the photo credits', () => {
  const label = { en: 'Photo credits', es: 'Créditos de las fotos' };
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const html = page(p.id, lang);
    const link = html.slice(html.indexOf('<footer')).match(new RegExp(`<a class="footer-link" href="([^"]*)">(?:(?!</a>)[\\s\\S])*<span>${label[lang]}</span></a>`));
    assert.equal(link?.[1], `${relativeHref(p.id, lang, 'about', lang)}#photo-credits`, `${p.id}/${lang}`);
  }
});
