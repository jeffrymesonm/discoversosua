import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from '../lib/image-size.mjs';

/** Runs assets/js/intro-gate.js in a fake browser and returns window and the <html> classes. */
function run({ hash = '', seen = false, reduced = false } = {}) {
  const classes = new Set();
  const store = seen ? { 'ds-intro-seen': '1' } : {};
  const window = {
    location: { hash },
    sessionStorage: { getItem: (k) => store[k] || null, setItem: (k, v) => { store[k] = v; } },
    matchMedia: () => ({ matches: reduced }),
    setTimeout: () => 1, clearTimeout: () => {}, addEventListener: () => {}, dispatchEvent: () => {},
  };
  const html = { classList: { add: (...c) => c.forEach((x) => classes.add(x)), remove: (...c) => c.forEach((x) => classes.delete(x)), contains: (c) => classes.has(c) } };
  const context = vm.createContext({ window, document: { documentElement: html, querySelectorAll: () => [] }, history: {}, CustomEvent: function CustomEvent() {} });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/intro-gate.js'), 'utf8'), context);
  return { window, classes, store };
}

test('shouldPlay: only on the home page, first visit, no section link, motion allowed', () => {
  const { shouldPlay } = run({ seen: true }).window.DSIntro;
  const base = { isHome: true, hash: '', reducedMotion: false, seen: false };
  assert.equal(shouldPlay(base), true);
  assert.equal(shouldPlay({ ...base, isHome: false }), false);
  assert.equal(shouldPlay({ ...base, hash: '#guide' }), false);
  assert.equal(shouldPlay({ ...base, reducedMotion: true }), false);
  assert.equal(shouldPlay({ ...base, seen: true }), false);
});

test('first visit: the page waits behind the opening, and the visit is remembered', () => {
  const { classes, store, window } = run();
  assert.ok(classes.has('is-preloading'));
  assert.equal(store['ds-intro-seen'], '1');
  window.siteReleasePage();
  assert.ok(classes.has('preloader-done') && !classes.has('is-preloading'));
});

test('second visit, a section link or reduced motion: no opening', () => {
  for (const options of [{ seen: true }, { hash: '#guide' }, { reduced: true }]) {
    assert.ok(!run(options).classes.has('is-preloading'), JSON.stringify(options));
  }
});
