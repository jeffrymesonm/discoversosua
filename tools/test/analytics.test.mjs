import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { build } from '../build.mjs';
import { ROOT } from '../lib/image-size.mjs';
import { ANALYTICS_ID, ORIGIN, SITE_PAGES, LANGS, pageFile } from '../../src/site.mjs';

const HOST = new URL(ORIGIN).hostname;
const SOURCE = fs.readFileSync(path.join(ROOT, 'assets/js/analytics.js'), 'utf8');

/** A fake element: attributes, one click listener, hidden and focus. */
const element = (attrs = {}) => ({
  hidden: true, focused: 0, parentElement: { hidden: true },
  getAttribute: (name) => attrs[name] ?? null,
  addEventListener(type, listener) { this[type] = listener; },
  focus() { this.focused += 1; },
});

/** Runs assets/js/analytics.js in a fake browser. */
function run({ saved, host = HOST, preloading = false, cookies = [], blocked = false } = {}) {
  const yes = element({ 'data-consent-answer': 'yes' });
  const no = element({ 'data-consent-answer': 'no' });
  const opener = element();
  const notice = { ...element({ 'data-id': ANALYTICS_ID, 'data-host': HOST }), querySelectorAll: () => [yes, no], querySelector: () => yes };
  const store = saved ? { 'ds-statistics': saved } : {};
  const guard = (fn) => (...args) => { if (blocked) throw new Error('blocked'); return fn(...args); };
  const scripts = [];
  const written = [];
  const events = {};
  const window = {
    location: { hostname: host },
    localStorage: { getItem: guard((k) => store[k] ?? null), setItem: guard((k, v) => { store[k] = v; }) },
    addEventListener: (type, listener) => { events[type] = listener; },
  };
  const document = {
    documentElement: { classList: { contains: (c) => preloading && c === 'is-preloading' } },
    head: { appendChild: (s) => scripts.push(s.src) },
    createElement: () => ({}),
    querySelector: () => notice,
    querySelectorAll: () => [opener],
    get cookie() { return cookies.join('; '); },
    set cookie(value) { written.push(value); },
  };
  vm.runInContext(SOURCE, vm.createContext({ window, document }));
  return { window, notice, yes, no, opener, store, scripts, written, events };
}

const TAG = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`;

test('first visit: the notice asks and nothing is loaded from Google', () => {
  const { notice, scripts, window } = run();
  assert.equal(notice.hidden, false);
  assert.deepEqual(scripts, []);
  assert.equal(window.dataLayer, undefined);
});

test('on the home page the notice waits for the opening', () => {
  const { notice, events } = run({ preloading: true });
  assert.equal(notice.hidden, true);
  events['site:loaded']();
  assert.equal(notice.hidden, false);
});

test('yes: the statistics start once, with everything about ads denied, and the answer is kept', () => {
  const { yes, notice, scripts, store, window } = run();
  yes.click();
  yes.click();
  assert.deepEqual(scripts, [TAG]);
  assert.equal(notice.hidden, true);
  assert.equal(store['ds-statistics'], 'yes');
  const calls = Array.from(window.dataLayer, (args) => [...args]);
  assert.deepEqual(calls.map((c) => c[0]), ['consent', 'js', 'config']);
  assert.deepEqual({ ...calls[0][2] }, { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
  assert.equal(calls[2][1], ANALYTICS_ID);
});

test('the answer holds on the next pages, without asking again', () => {
  const yes = run({ saved: 'yes' });
  assert.deepEqual([yes.notice.hidden, yes.scripts], [true, [TAG]]);
  const no = run({ saved: 'no' });
  assert.deepEqual([no.notice.hidden, no.scripts], [true, []]);
});

test('no after a yes, from the footer: the statistics stop, their cookies go and the focus returns', () => {
  const { opener, no, notice, store, window, written } = run({ saved: 'yes', cookies: ['_ga=1', '_ga_ABC=2', 'other=3'] });
  assert.equal(opener.parentElement.hidden, false);
  opener.click();
  assert.equal(notice.hidden, false);
  no.click();
  assert.equal(store['ds-statistics'], 'no');
  assert.equal(window[`ga-disable-${ANALYTICS_ID}`], true);
  assert.deepEqual([...new Set(written.map((c) => c.split('=')[0]))], ['_ga', '_ga_ABC']);
  assert.ok(written.some((c) => c.includes(`domain=.${HOST}`)) && written.every((c) => c.includes('1970')));
  assert.equal(opener.focused, 1);
});

test('local previews never count as visits, and a browser without storage still works', () => {
  const local = run({ host: 'localhost' });
  local.yes.click();
  assert.deepEqual(local.scripts, []);
  const blocked = run({ blocked: true });
  assert.equal(blocked.notice.hidden, false);
  blocked.yes.click();
  assert.deepEqual(blocked.scripts, [TAG]);
});

let outDir;
before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'analytics-build-'));
  build({ root: ROOT, outDir });
});

test('every page carries the notice and the footer button, hidden, and no tag of Google', () => {
  assert.match(ANALYTICS_ID, /^G-[A-Z0-9]+$/);
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const html = fs.readFileSync(path.join(outDir, pageFile(p.id, lang)), 'utf8');
    const name = `${p.id}/${lang}`;
    assert.match(html, new RegExp(`<section class="consent"[^>]*data-id="${ANALYTICS_ID}" data-host="${HOST}"[^>]* hidden>`), name);
    assert.equal(html.match(/data-consent-answer="(yes|no)"/g)?.length, 2, name);
    assert.match(html.slice(html.indexOf('<footer')), /<li hidden><button[^>]*data-consent-open/, name);
    assert.match(html, /assets\/js\/analytics\.js\?v=/, name);
    assert.doesNotMatch(html, /googletagmanager/, name);
  }
});
