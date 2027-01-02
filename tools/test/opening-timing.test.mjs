import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from '../lib/image-size.mjs';

/** Loads assets/js/preloader.js on a page without the opening and returns its timing plan. */
function load({ phone = false } = {}) {
  const classes = new Set();
  const window = {
    matchMedia: (query) => ({ matches: phone && query === '(max-width: 480px)' }), performance: { now: () => 0 },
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

test('on a phone the opening takes about two seconds', () => {
  const { plan, SEQUENCE, LIMIT } = load({ phone: true });
  const { skip, countDuration, imageDeadline } = plan(300);
  const length = SEQUENCE.beforeCount + countDuration + SEQUENCE.exit;
  assert.equal(skip, false);
  assert.ok(length >= 1500 && length <= 2300, `${length} ms`);
  assert.ok(300 + imageDeadline + SEQUENCE.exit <= LIMIT, 'a photo that never loads does not hold it past the limit');
});

test('the movements of the opening keep the pace of its timeline', () => {
  const css = fs.readFileSync(path.join(ROOT, 'assets/css/preloader.css'), 'utf8');
  const script = fs.readFileSync(path.join(ROOT, 'assets/js/preloader.js'), 'utf8');
  assert.match(script, /preloader\.style\.setProperty\('--pace'/);
  const placing = css.match(/\.is-placing \.preloader__window \{([\s\S]*?)\}/)[1];
  assert.match(placing, /transform calc\(0\.9s \* var\(--pace, 1\)\)/);
  assert.match(css.match(/\.preloader__bg \{([\s\S]*?)\}/)[1], /opacity calc\(0\.8s \* var\(--pace, 1\)\)/);
});

test('the photos of the opening take turns themselves, not the <picture> around them', () => {
  const css = fs.readFileSync(path.join(ROOT, 'assets/css/preloader.css'), 'utf8');
  const script = fs.readFileSync(path.join(ROOT, 'assets/js/preloader.js'), 'utf8');
  assert.doesNotMatch(css, /\.preloader__slides > /);
  assert.doesNotMatch(script, /slidesBox\.children/);
});
