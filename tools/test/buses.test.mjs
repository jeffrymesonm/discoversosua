import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from '../build.mjs';
import { pageFile } from '../../src/site.mjs';
import { BUSES } from '../../src/data/buses.mjs';
import { checkEntries } from '../lib/data-check.mjs';
import { ROOT } from '../lib/image-size.mjs';

let outDir;
const section = (lang) => fs.readFileSync(path.join(outDir, pageFile('getting-around', lang)), 'utf8').match(/<section[^>]*id="buses"[\s\S]*?<\/section>/)[0];
const text = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const minutes = (time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-buses-'));
  build({ root: ROOT, outDir });
});

test('the eight destinations from Sosúa, with every departure of the company’s website', () => {
  assert.deepEqual(checkEntries('buses', [BUSES]), []);
  assert.deepEqual(BUSES.destinations.map((d) => [d.name.es, d.departures.length]), [
    ['Santo Domingo (27 de Febrero)', 28],
    ['Santo Domingo (Las Américas)', 23],
    ['Santo Domingo (Puente Juan Carlos)', 23],
    ['Santiago (Las Colinas)', 14],
    ['Santiago (Los Jardines)', 14],
    ['Santiago (Canabacoa)', 28],
    ['La Vega', 28],
    ['Puerto Plata', 28],
  ]);
});

test('departures are in order, and every bus arrives the same day after it leaves', () => {
  for (const d of BUSES.destinations) {
    const rows = d.departures.map((row) => row.match(/^(\d\d:\d\d) (\d\d:\d\d) (\d+)$/).slice(1));
    const leaves = rows.map(([leave]) => minutes(leave));
    assert.deepEqual(leaves, [...leaves].sort((a, b) => a - b), d.id);
    for (const [leave, arrive] of rows) assert.ok(minutes(arrive) - minutes(leave) >= 40 && minutes(arrive) - minutes(leave) <= 375, `${d.id} ${leave} ${arrive}`);
  }
});

test('each destination tells its fare, how many buses there are and between what times', () => {
  const es = text(section('es'));
  assert.match(es, /Santo Domingo \(27 de Febrero\) RD\$600–650 · 28 salidas al día, de 4:50 AM a 6:20 PM/);
  assert.match(es, /Puerto Plata RD\$50 · 28 salidas al día, de 4:50 AM a 6:20 PM/);
  assert.match(text(section('en')), /Santiago \(Las Colinas\) RD\$250 · 14 departures a day, from 5:20 AM to 6:20 PM/);
});

test('every departure can be read without JavaScript: when it leaves, when it arrives and its fare', () => {
  const es = section('es');
  assert.match(text(es), /Sale Llega \(aprox\.\) Precio 4:50 AM 8:45 AM RD\$650 5:20 AM 10:15 AM RD\$600/);
  assert.equal(es.match(/<tr><th scope="row">/g).length, BUSES.destinations.reduce((n, d) => n + d.departures.length, 0));
});

test('it says how to buy the ticket: no booking, 15 minutes before, at the office', () => {
  assert.match(text(section('es')), /No hace falta reservar.*15 minutos antes.*compra el boleto en la oficina/);
  assert.match(text(section('en')), /no need to book.*15 minutes before.*buy the ticket at the office/i);
});

test('the times say when they were looked up and link to the company’s website', () => {
  assert.match(text(section('es')), /22 de diciembre de 2026/);
  for (const lang of ['en', 'es']) assert.ok(section(lang).includes('href="https://caribetours.com.do/#reservar"'));
});

test('assistants get the buses too', () => {
  assert.match(fs.readFileSync(path.join(outDir, 'llms.txt'), 'utf8'), /Santo Domingo \(27 de Febrero\): RD\$600–650, 28 departures a day, from 4:50 AM to 6:20 PM/);
});
