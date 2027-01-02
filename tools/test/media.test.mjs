import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MEDIA, hasPhoto, shareImage } from '../../src/data/media.mjs';
import { PHOTOS_NEEDED, neededPhoto } from '../../src/data/photos-needed.mjs';
import { ICONS } from '../../src/icons.mjs';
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
  // The versions for phones are not photos of their own: phone-photos.test.mjs checks them.
  const onDisk = [...walk('assets/img').filter((f) => !f.startsWith('assets/img/phone/')), ...(fs.existsSync(path.join(root, 'assets/video')) ? walk('assets/video') : [])];
  for (const f of onDisk) assert.ok(listed.has(f), `${f} is not in MEDIA`);
});

test('every photo the data uses has a MEDIA entry, or is on the list of photos still to take', () => {
  const used = [...EXCURSIONS.flatMap((e) => [e.photo.src, ...(e.boats || []).map((b) => b.photo.src)]),
    ...ACTIVITIES.filter((a) => a.photo).map((a) => a.photo.src), ...POSTS.map((p) => p.photo)];
  for (const f of used) assert.ok(hasPhoto(f) || neededPhoto(f), f);
});

test('every entry says what it shows in both languages', () => {
  for (const m of MEDIA) assert.ok(m.shows.en.trim() && m.shows.es.trim(), m.file);
});

test('credits: owner photos, those of the ranch, or free licenses with a source page', () => {
  for (const m of MEDIA) {
    const { license, licenseUrl, url, author } = m.credit;
    // Only licenses that allow ads on the page and cropping: no NC and no ND.
    assert.match(license, /^(Owner|Rancho El Contento|CC0|Public domain|CC BY(-SA)? \d\.\d)$/, m.file);
    // The ranch's photos have no free license: only where the guide sends people to it, and with its name.
    if (license === 'Rancho El Contento') assert.ok(/\/horse-ranch\.webp$/.test(m.file) && m.place.es === license, m.file);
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

test('photos that need a credit are used where the note prints it, or in the pictures of the home page that the About page credits', () => {
  for (const m of MEDIA.filter((x) => x.credit.licenseUrl)) assert.match(m.file, /^assets\/img\/(activities\/|blog\/|pages\/|intro\/|trail\/)/, m.file);
});

test('a photo that is not the owner’s was taken in the place it is shown for', () => {
  for (const m of MEDIA.filter((x) => x.credit.license !== 'Owner')) {
    const elsewhere = {
      'blog/samana': 'Samaná', sister: 'Cabarete', 'activities/laguna-dudu-playa-grande': 'Cabrera',
      'activities/rio-san-juan': 'Río San Juan', 'activities/dominican-cooking': 'Punta Cana',
      'activities/horse-ranch': 'Rancho El Contento', 'blog/horse-ranch': 'Rancho El Contento',
    };
    assert.equal(m.credit.taken, elsewhere[m.file.replace(/^assets\/img\/|\.webp$/g, '')] ?? 'Sosúa', m.file);
  }
});

test('the dish of the cooking class was photographed in Punta Cana, and the card says so', () => {
  assert.deepEqual(MEDIA.find((m) => m.file === 'assets/img/activities/dominican-cooking.webp')?.place, { en: 'Punta Cana', es: 'Punta Cana' });
});

test('photos still to take: an icon holds the place of each one until its file is in MEDIA', () => {
  assert.equal(new Set(PHOTOS_NEEDED.map((p) => p.file)).size, PHOTOS_NEEDED.length);
  for (const p of PHOTOS_NEEDED) {
    assert.ok(!hasPhoto(p.file) && !fs.existsSync(path.join(root, p.file)), `${p.file}: the photo is here, take it off the list`);
    assert.ok(ICONS[p.icon], `${p.file}: no icon ${p.icon}`);
    assert.ok(p.need.trim() && p.where.trim() && p.size, p.file);
  }
  assert.deepEqual(Object.keys(ICONS).filter((name) => !PHOTOS_NEEDED.some((p) => p.icon === name)), [], 'icons nothing uses');
});

test('a page without its photo is shared with the photo of the home page', () => {
  assert.equal(shareImage('assets/img/pages/services.webp'), 'assets/img/pages/services.webp');
  assert.equal(shareImage('assets/img/pages/live-music.webp'), 'assets/img/hero-poster.webp');
  assert.throws(() => shareImage('assets/img/nope.webp'), /No MEDIA entry/);
});
