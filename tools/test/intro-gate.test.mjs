import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from '../lib/image-size.mjs';
import { PHONE_MEDIA } from '../lib/phone-photo.mjs';

/** Runs assets/js/intro-gate.js in a fake browser and returns window and the <html> classes. */
function run({ hash = '', seen = false, reduced = false, phone = false } = {}) {
  const classes = new Set();
  const store = seen ? { 'ds-intro-seen': '1' } : {};
  const window = {
    location: { hash },
    sessionStorage: { getItem: (k) => store[k] || null, setItem: (k, v) => { store[k] = v; } },
    matchMedia: (query) => ({ matches: query.includes('reduced-motion') ? reduced : phone && query === PHONE_MEDIA }),
    setTimeout: () => 1, clearTimeout: () => {}, addEventListener: () => {}, dispatchEvent: () => {},
  };
  const html = { classList: { add: (...c) => c.forEach((x) => classes.add(x)), remove: (...c) => c.forEach((x) => classes.delete(x)), contains: (c) => classes.has(c) } };
  const context = vm.createContext({ window, document: { documentElement: html, querySelectorAll: () => [] }, history: {}, CustomEvent: function CustomEvent() {} });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/intro-gate.js'), 'utf8'), context);
  return { window, classes, store };
}

test('shouldPlay: only on the home page, first visit, no section link, motion allowed, not on a phone', () => {
  const { shouldPlay } = run({ seen: true }).window.DSIntro;
  const base = { isHome: true, hash: '', reducedMotion: false, seen: false, phone: false };
  assert.equal(shouldPlay(base), true);
  assert.equal(shouldPlay({ ...base, isHome: false }), false);
  assert.equal(shouldPlay({ ...base, hash: '#guide' }), false);
  assert.equal(shouldPlay({ ...base, reducedMotion: true }), false);
  assert.equal(shouldPlay({ ...base, seen: true }), false);
  assert.equal(shouldPlay({ ...base, phone: true }), false);
});

test('first visit: the page waits behind the opening, and the visit is remembered', () => {
  const { classes, store, window } = run();
  assert.ok(classes.has('is-preloading'));
  assert.equal(store['ds-intro-seen'], '1');
  window.siteReleasePage();
  assert.ok(classes.has('preloader-done') && !classes.has('is-preloading'));
});

test('second visit, a section link, reduced motion or a phone: no opening', () => {
  for (const options of [{ seen: true }, { hash: '#guide' }, { reduced: true }, { phone: true }]) {
    assert.ok(!run(options).classes.has('is-preloading'), JSON.stringify(options));
  }
});

test('on a phone the hero is there from the first paint; only the title waits, to be measured', () => {
  const css = fs.readFileSync(path.join(ROOT, 'assets/css/styles.css'), 'utf8').replace(/\r/g, '');
  const states = css.slice(css.indexOf('/* ============ Animation states'));
  const phone = states.match(/@media \(max-width: 480px\) \{\n([\s\S]*?)\n\}/)?.[1] ?? '';
  const [, shown] = phone.match(/((?:\s*\.js [^,{]+,?)+) \{\n\s*opacity: 1;/) ?? [];
  for (const part of ['.hero__media', '.hero__actions', '.float-card__inner', '.hero__text .word']) assert.ok(shown?.includes(`.js ${part}`), part);
  assert.doesNotMatch(shown ?? '', /hero__title/);
  assert.match(phone, /transition: none;/);
  assert.match(phone, /filter: none;/);
  assert.ok(states.indexOf('@media (max-width: 480px)') > states.indexOf('.js [data-words] .word'), 'after the rules it undoes');
});
