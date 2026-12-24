import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from '../build.mjs';
import { ROOT } from '../lib/image-size.mjs';
import { SITE_PAGES, LANGS, ADSENSE_CLIENT, ADSENSE_SCRIPT, pageFile } from '../../src/site.mjs';

let outDir;
const read = (rel) => fs.readFileSync(path.join(outDir, rel), 'utf8');
const count = (text, part) => text.split(part).length - 1;
const META = `<meta name="google-adsense-account" content="${ADSENSE_CLIENT}">`;
const SCRIPT = `<script async src="${ADSENSE_SCRIPT}" crossorigin="anonymous"></script>`;

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'adsense-build-'));
  build({ root: ROOT, outDir });
});

test('the publisher ID is the AdSense account of the three sites', () => {
  assert.equal(ADSENSE_CLIENT, 'ca-pub-2685050044287241');
  assert.equal(ADSENSE_SCRIPT, 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2685050044287241');
});

test('every page of the guide carries the account and AdSense’s tag once, in its head', () => {
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const html = read(pageFile(p.id, lang));
    const head = html.slice(0, html.indexOf('</head>'));
    const name = `${p.id}/${lang}`;
    assert.equal(count(head, META), 1, name);
    assert.equal(count(head, SCRIPT), 1, name);
    assert.equal(count(html, 'googlesyndication'), 1, name);
  }
});

test('the error page has no ads', () => {
  assert.doesNotMatch(read('404.html'), /googlesyndication|google-adsense-account/);
});

test('ads.txt names the account as the one seller of the site’s ads', () => {
  assert.equal(read('ads.txt'), 'google.com, pub-2685050044287241, DIRECT, f08c47fec0942fa0\n');
});
