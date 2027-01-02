import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from '../lib/image-size.mjs';

/** Loads assets/js/preloader.js on a page without the opening and returns its timing plan. */
function load() {
  const classes = new Set();
  const window = {
    matchMedia: () => ({ matches: false }), performance: { now: () => 0 },
    dispatchEvent: () => {}, setTimeout: () => 1, clearTimeout: () => {},
  };
  const root = { classList: { add: (...c) => c.forEach((x) => classes.add(x)), remove: (...c) => c.forEach((x) => classes.delete(x)), contains: (c) => classes.has(c) } };
  const context = vm.createContext({ window, document: { documentElement: root, querySelector: () => null }, CustomEvent: function CustomEvent() {} });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/preloader.js'), 'utf8'), context);
  return window.DSOpening;
}

test('the whole opening fits within 6.5 s of the page starting to load', () => {
  const { plan, LIMIT, SEQUENCE } = load();
  assert.equal(LIMIT, 6500);
  for (const now of [0, 300, 1000, 2000, 2500]) {
    const p = plan(now);
    assert.equal(p.skip, false, `at ${now} ms`);
    // fade-in wait + count start + counting + exit must end by the limit
    assert.ok(now + SEQUENCE.beforeCount + p.countDuration + SEQUENCE.exit <= LIMIT, `count at ${now} ms`);
    // a photo that never loads stops holding the counter in time for the exit
    assert.ok(now + p.imageDeadline + SEQUENCE.exit <= LIMIT, `image wait at ${now} ms`);
  }
});

test('a normal start keeps the full count', () => {
  assert.equal(load().plan(200).countDuration, 1900);
});

test('too late to play it well: no opening at all', () => {
  const { plan } = load();
  for (const now of [4500, 6500, 9000]) assert.equal(plan(now).skip, true, `at ${now} ms`);
});

test('the photos of the opening take turns themselves, not the <picture> around them', () => {
  const css = fs.readFileSync(path.join(ROOT, 'assets/css/preloader.css'), 'utf8');
  const script = fs.readFileSync(path.join(ROOT, 'assets/js/preloader.js'), 'utf8');
  assert.doesNotMatch(css, /\.preloader__slides > /);
  assert.doesNotMatch(script, /slidesBox\.children/);
});
