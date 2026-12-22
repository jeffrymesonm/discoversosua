import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from '../lib/image-size.mjs';

/** Loads assets/js/tonight.js as the browser would, with a page that has no tonight card. */
function load(card = null) {
  const window = {};
  const context = vm.createContext({ window, document: { querySelector: () => card }, Date, JSON, Intl });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/tonight.js'), 'utf8'), context);
  return window.DSTonight;
}

const N = [{ day: 3 }, { day: 5 }, { day: 6 }];

test('on a night with live music, that night is tonight', () => {
  const { pickNight } = load();
  for (const d of [3, 5, 6]) assert.deepEqual([pickNight(N, d).night.day, pickNight(N, d).isToday], [d, true]);
});

test('on a day without live music, the next night is shown, never as tonight', () => {
  const { pickNight } = load();
  for (const [d, next] of [[0, 3], [1, 3], [2, 3], [4, 5]]) assert.deepEqual([pickNight(N, d).night.day, pickNight(N, d).isToday], [next, false]);
});

test('the card text: "Tonight" for today, the day name otherwise', () => {
  const label = { textContent: '' };
  const attrs = {
    'data-nights': JSON.stringify([{ day: 3, where: '2 places' }, { day: 5, where: 'Hotel Voramar' }, { day: 6, where: '3 places' }]),
    'data-day-names': JSON.stringify(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']),
    'data-today-label': 'Tonight',
  };
  const card = { getAttribute: (n) => attrs[n], querySelector: () => label };
  const { render } = load(card);
  render(card, 3); assert.equal(label.textContent, 'Tonight\u00A0· 2 places');
  render(card, 4); assert.equal(label.textContent, 'Fri\u00A0· Hotel Voramar');
  render(card, 0); assert.equal(label.textContent, 'Wed\u00A0· 2 places');
});

test('"tonight" follows Sosúa’s time, not the visitor’s', () => {
  const { sosuaDay } = load();
  assert.equal(sosuaDay(new Date('2026-12-22T02:00:00Z')), 1); // Monday 10 PM in Sosúa
  assert.equal(sosuaDay(new Date('2026-12-22T05:00:00Z')), 2); // Tuesday 1 AM in Sosúa
});
