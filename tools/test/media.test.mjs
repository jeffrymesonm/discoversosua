import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MEDIA } from '../../src/data/media.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { ACTIVITIES } from '../../src/data/activities.mjs';
import { POSTS } from '../../src/data/blog/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const size = (rel) => fs.statSync(path.join(root, rel)).size;
const walk = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true })
  .flatMap((d) => (d.isDirectory() ? walk(`${dir}/${d.name}`) : [`${dir}/${d.name}`]));

test('every media entry exists and every image or video file is listed', () => {
  for (const m of MEDIA) assert.ok(fs.existsSync(path.join(root, m.file)), m.file);
  const listed = new Set(MEDIA.map((m) => m.file));
  const onDisk = [...walk('assets/img'), ...(fs.existsSync(path.join(root, 'assets/video')) ? walk('assets/video') : [])];
  for (const f of onDisk) assert.ok(listed.has(f), `${f} is not in MEDIA`);
});

test('every photo the data uses has a MEDIA entry', () => {
  const used = [...EXCURSIONS.flatMap((e) => [e.photo.src, ...(e.boats || []).map((b) => b.photo.src)]),
    ...ACTIVITIES.filter((a) => a.photo).map((a) => a.photo.src), ...POSTS.map((p) => p.photo)];
  const listed = new Set(MEDIA.map((m) => m.file));
  for (const f of used) assert.ok(listed.has(f), f);
});

test('every entry says what it shows in both languages', () => {
  for (const m of MEDIA) assert.ok(m.shows.en.trim() && m.shows.es.trim(), m.file);
});

test('credits: owner photos, or free licenses with a source page', () => {
  for (const m of MEDIA) {
    const { license, licenseUrl, url, author } = m.credit;
    assert.ok(['Owner', 'CC0', 'Public domain', 'CC BY 2.0', 'CC BY-SA 2.0', 'CC BY-SA 3.0', 'CC BY-SA 4.0'].includes(license), m.file);
    if (license !== 'Owner') assert.match(url, /^https:\/\//, m.file);
    // A license that asks for the credit has everything the note under the photo prints.
    assert.equal(Boolean(licenseUrl), license.startsWith('CC BY'), m.file);
    if (licenseUrl) {
      const [, kind, version] = license.match(/^CC (BY(?:-SA)?) (\d\.\d)$/);
      assert.ok(author, m.file);
      assert.equal(licenseUrl, `https://creativecommons.org/licenses/${kind.toLowerCase()}/${version}/`, m.file);
    }
  }
});

test('file sizes stay light', () => {
  for (const m of MEDIA) {
    const limit = m.file.endsWith('.mp4') ? (m.file.includes('small') ? 1.5e6 : 4e6) : m.file === 'assets/img/hero-poster.webp' ? 5e5 : 4e5;
    assert.ok(size(m.file) <= limit, `${m.file} is ${size(m.file)} bytes`);
  }
});

test('self-hosted fonts are present', () => {
  for (const f of ['assets/fonts/shantell-sans.woff2', 'assets/fonts/inter.woff2', 'assets/fonts/OFL.txt']) assert.ok(fs.existsSync(path.join(root, f)), f);
});

test('photos that need a credit are used only on activity cards and in the blog, where the note prints it', () => {
  for (const m of MEDIA.filter((x) => x.credit.licenseUrl)) assert.match(m.file, /^assets\/img\/(activities\/|blog\/|pages\/(blog|services)\.webp$)/, m.file);
});
