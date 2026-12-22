import { test } from 'node:test';
import assert from 'node:assert/strict';
import { maskPoints, framePoints, polygon, maskCss } from '../lib/mask.mjs';

const COUNT = 80;
const inBox = (pts) => pts.every(([x, y]) => x >= 0 && x <= 100 && y >= 0 && y <= 100);

test('mask and frame have the same number of points, inside the box', () => {
  for (const pts of [maskPoints(COUNT), maskPoints(COUNT, { tall: true }), framePoints(COUNT)]) {
    assert.equal(pts.length, COUNT);
    assert.ok(inBox(pts));
  }
});

test('the frame reaches the four corners', () => {
  const f = framePoints(COUNT);
  for (const [cx, cy] of [[0, 0], [100, 0], [100, 100], [0, 100]]) assert.ok(f.some(([x, y]) => x === cx && y === cy), `${cx},${cy}`);
});

test('the mask is wider than tall, also in a portrait box (4:5)', () => {
  const span = (pts) => [0, 1].map((k) => Math.max(...pts.map((p) => p[k])) - Math.min(...pts.map((p) => p[k])));
  const [w, h] = span(maskPoints(COUNT));
  assert.ok((w * 16) / (h * 9) > 1.6, 'landscape 16:9');
  const [tw, th] = span(maskPoints(COUNT, { tall: true }));
  assert.ok((tw * 4) / (th * 5) > 1.6, 'portrait 4:5');
});

test('the mask is symmetric and arches over the nose between two lower lenses', () => {
  const pts = maskPoints(COUNT);
  for (const [x, y] of pts) assert.ok(pts.some(([a, b]) => Math.abs(a - (100 - x)) < 0.02 && b === y), `${x},${y} has no mirror`);
  const lower = pts.slice(COUNT / 2);
  const lowest = (from, to) => Math.max(...lower.filter(([x]) => x >= from && x <= to).map(([, y]) => y));
  assert.ok(lowest(48, 52) < 70, 'nose arch');
  assert.ok(lowest(20, 40) > 90 && lowest(60, 80) > 90, 'lenses');
});

test('polygon() and the generated CSS', () => {
  assert.equal(polygon(maskPoints(COUNT)).split(',').length, COUNT);
  assert.match(polygon([[0, 0], [12.345, 100]]), /^polygon\(0% 0%, 12\.35% 100%\)$/);
  const css = maskCss();
  assert.match(css, /--mask-shape:polygon\(/);
  assert.match(css, /--mask-frame:polygon\(/);
  assert.match(css, /@media \(max-width: 767px\)\{:root\{--mask-shape:polygon\(/);
});
