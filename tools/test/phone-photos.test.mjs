import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { build } from '../build.mjs';
import { ROOT, imageSize } from '../lib/image-size.mjs';
import { needsPhoneVersion, phoneBox, phoneFile } from '../lib/phone-photo.mjs';
import { MEDIA, hasPhoto } from '../../src/data/media.mjs';
import { img } from '../../src/components.mjs';
import { SITE_PAGES, LANGS, pageFile } from '../../src/site.mjs';

const HERO = 'assets/img/hero-poster.webp';
const weight = (rel) => fs.statSync(path.join(ROOT, rel)).size;
const heavy = MEDIA.map((m) => m.file).filter(needsPhoneVersion);
const walk = (dir) => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })
  .flatMap((d) => (d.isDirectory() ? walk(`${dir}/${d.name}`) : [`${dir}/${d.name}`]));

let outDir;
const read = (rel) => fs.readFileSync(path.join(outDir, rel), 'utf8');

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'phone-build-'));
  build({ root: ROOT, outDir });
});

test('every heavy photo has a lighter version for phones, big enough for its frame', () => {
  assert.ok(heavy.includes(HERO));
  for (const file of heavy) {
    const phone = phoneFile(file);
    assert.ok(fs.existsSync(path.join(ROOT, phone)), `${phone}: run node tools/phone-photos.mjs`);
    assert.ok(weight(phone) < weight(file), `${phone} is not lighter than ${file}`);
    const { width, height } = imageSize(phone);
    const original = imageSize(file);
    const box = phoneBox(file);
    assert.ok(width >= Math.min(box.width, original.width) - 1 || height >= Math.min(box.height, original.height) - 1, `${phone} is ${width}x${height}`);
  }
});

test('no version for phones is left over', () => {
  for (const phone of walk('assets/img/phone')) {
    const file = phone.replace('assets/img/phone/', 'assets/img/');
    assert.ok(hasPhoto(file) && needsPhoneVersion(file), phone);
  }
});

test('a phone shows the same part of the photo: only the hero, in its 4:5 frame, is cropped', () => {
  assert.deepEqual(heavy.filter((file) => phoneBox(file).crop), [HERO]);
  for (const file of heavy) {
    const phone = imageSize(phoneFile(file));
    const original = imageSize(file);
    const ratio = phoneBox(file).crop ? 4 / 5 : original.width / original.height;
    assert.ok(Math.abs(phone.width / phone.height - ratio) < 0.01, file);
  }
});

test('a heavy photo offers its version to phones and keeps the whole one for the rest', () => {
  const html = img({ file: HERO, lang: 'en', prefix: '../', loading: 'eager' });
  assert.match(html, /^<picture><source media="\(max-width: 480px\)" srcset="\.\.\/assets\/img\/phone\/hero-poster\.webp" width="\d+" height="\d+"><img src="\.\.\/assets\/img\/hero-poster\.webp"[^>]*fetchpriority="high"><\/picture>$/);
  const light = MEDIA.map((m) => m.file).find((f) => f.endsWith('.webp') && !needsPhoneVersion(f));
  assert.match(img({ file: light, lang: 'en', prefix: '' }), /^<img /);
});

test('the first photo of every page stays light on a phone', () => {
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const html = read(pageFile(p.id, lang));
    for (const [, source, src] of html.matchAll(/(?:<source media="[^"]*" srcset="([^"]+)"[^>]*>)?<img[^>]*src="([^"]+)"[^>]*fetchpriority="high"/g)) {
      const file = (source || src).replace(/^(\.\.\/)*/, '');
      assert.ok(weight(file) <= 120 * 1024, `${p.id}/${lang}: ${file} is ${Math.round(weight(file) / 1024)} KB`);
    }
  }
});

test('the photos that follow the pointer wait in a template: nothing downloads them with the page', () => {
  for (const lang of LANGS) {
    const html = read(pageFile('home', lang));
    const [, photos] = html.match(/<div class="trail"[^>]*>\s*<template data-trail-photos>([\s\S]*?)<\/template>\s*<\/div>/) ?? [];
    assert.equal((photos ?? '').split('data-trail-item').length - 1, 8, lang);
    assert.equal(html.split('data-trail-item').length - 1, 8, lang);
  }
});

/** Runs assets/js/trail.js on a page with the photos in their template. */
function runTrail({ readyState }) {
  const listeners = {};
  const observers = [];
  const item = { animate() {} };
  let placed = false;
  const template = { content: { kind: 'photos' }, replaceWith(content) { assert.equal(content, template.content); placed = true; } };
  const section = {
    querySelector: (s) => (s === '[data-trail-photos]' && !placed ? template : null),
    querySelectorAll: () => (placed ? [item] : []),
    addEventListener() {},
  };
  const window = {
    matchMedia: () => ({ matches: false }),
    addEventListener: (type, fn) => { listeners[type] = fn; },
    IntersectionObserver: class { constructor(fn) { this.fn = fn; this.on = false; observers.push(this); } observe() { this.on = true; } disconnect() { this.on = false; } },
  };
  const context = vm.createContext({ window, document: { readyState, querySelector: () => section }, Array, IntersectionObserver: window.IntersectionObserver });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/trail.js'), 'utf8'), context);
  return { listeners, observers, isPlaced: () => placed };
}

test('the trail photos come in once the page has loaded and their section is near', () => {
  const page = runTrail({ readyState: 'interactive' });
  assert.equal(page.observers.length, 0, 'nothing before the page has loaded');
  page.listeners.load();
  assert.equal(page.observers.length, 1);
  page.observers[0].fn([{ isIntersecting: false }]);
  assert.ok(!page.isPlaced(), 'still far');
  page.observers[0].fn([{ isIntersecting: true }]);
  assert.ok(page.isPlaced());
  assert.ok(!page.observers[0].on, 'asked only once');
});

test('the trail photos also come in when the script runs after the page has loaded', () => {
  const page = runTrail({ readyState: 'complete' });
  page.observers[0].fn([{ isIntersecting: true }]);
  assert.ok(page.isPlaced());
});
