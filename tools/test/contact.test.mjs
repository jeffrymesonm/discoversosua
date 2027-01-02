import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { build } from '../build.mjs';
import { checkOutput } from '../lib/output-check.mjs';
import { ROOT } from '../lib/image-size.mjs';
import { EXCURSIONS } from '../../src/data/excursions.mjs';
import { excursionPageId } from '../../src/data/own-pages/index.mjs';
import { BRAND, CONTACT_FORM, EMAIL, LANGS, SITE_PAGES, pageFile, relativeHref } from '../../src/site.mjs';

const SOURCE = fs.readFileSync(path.join(ROOT, 'assets/js/contact.js'), 'utf8');
let outDir;
const page = (id, lang) => fs.readFileSync(path.join(outDir, pageFile(id, lang)), 'utf8');
const mainOf = (html) => html.match(/<main[\s\S]*<\/main>/)[0];
const popupOf = (id, lang) => page(id, lang).match(/<dialog[\s\S]*?<\/dialog>/)[0];
const unescape = (s) => s.replace(/&#39;/g, "'").replace(/&amp;/g, '&');
const formOf = (lang) => page('excursions', lang).match(/<form class="contact[\s\S]*?<\/form>/)[0];

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'contact-build-'));
  build({ root: ROOT, outDir });
});

test('the home page has no open form, which only brought spam, and only the booking one tells robots where it posts to', () => {
  assert.equal(CONTACT_FORM, 'https://formspree.io/f/xjyrjqko');
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const html = page(p.id, lang);
    assert.equal(html.includes(CONTACT_FORM), p.id === 'excursions', `${p.id}/${lang}`);
    assert.doesNotMatch(html, /#contact"|id="contact"/, `${p.id}/${lang}`);
  }
  for (const lang of LANGS) assert.doesNotMatch(mainOf(page('home', lang)), /<form\b/, lang);
  assert.doesNotMatch(fs.readFileSync(path.join(outDir, 'llms.txt'), 'utf8'), /#contact/);
});

test('wherever the email address can be read, pressing it opens the popup with the form', () => {
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const html = page(p.id, lang);
    const label = `${p.id}/${lang}`;
    const links = html.match(new RegExp(`<a[^>]* href="mailto:${EMAIL}" aria-haspopup="dialog" data-write-open[^>]*>${EMAIL}</a>`, 'g')) ?? [];
    assert.ok(links.length >= 1, label);
    // No other address in the text: apart from the links, it is only in the structured data and in what the forms say when they fail.
    const rest = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/ data-failed="[^"]*"/g, '');
    assert.equal(rest.split(`>${EMAIL}<`).length - 1, links.length, label);
    assert.equal(rest.split(EMAIL).length - 1, links.length * 2, label);
    assert.equal(html.match(/<dialog\b/g).length, 1, label);
    for (const script of ['write', 'contact']) assert.match(html, new RegExp(`assets/js/${script}\\.js\\?v=`), label);
  }
});

test('the popup asks for the name, the email and the message, and next to an excursion for the day and the people', () => {
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const dialog = popupOf(p.id, lang);
    const label = `${p.id}/${lang}`;
    const withTrips = mainOf(page(p.id, lang)).includes('data-excursion="');
    const asked = [...dialog.matchAll(/<(?:input|textarea)[^>]* id="([^"]+)"[^>]* name="([^"_]+)"[^>]*>/g)];
    assert.deepEqual(asked.map((m) => m[2]), [...(withTrips ? ['personas', 'dia'] : []), 'name', 'email', 'message'], label);
    for (const [tag, id] of asked) assert.ok(/ required/.test(tag) && dialog.includes(`<label class="contact__label" for="${id}">`), `${label}: ${id}`);
    assert.equal(/<fieldset[^>]* disabled hidden>/.test(dialog), withTrips, label);
    assert.ok(dialog.includes(`name="subject" value="Mensaje desde ${BRAND} (${lang.toUpperCase()})"`), label);
    assert.ok(dialog.includes(`name="_language" value="${lang}"`), label);
    assert.match(dialog, /name="_gotcha"[^>]* tabindex="-1"/, label);
    assert.doesNotMatch(dialog, /\saction=/, label);
    assert.ok(dialog.includes(`href="${relativeHref(p.id, lang, 'privacy', lang)}#data-we-receive"`), label);
  }
});

test('the address next to an excursion says which one, in Spanish for the user, with the message begun', () => {
  for (const e of EXCURSIONS.filter((x) => !x.booking)) for (const lang of LANGS) for (const id of ['excursions', excursionPageId(e)]) {
    const [, name, message] = unescape(mainOf(page(id, lang))).match(new RegExp(`data-write-open data-excursion="${e.name.es}" data-name="([^"]*)" data-message="([^"]*)"`)) ?? [];
    assert.equal(name, e.name[lang], `${id}/${lang}`);
    assert.ok(message.includes(e.name[lang]) && message.includes(BRAND), `${id}/${lang}`);
  }
});

test('the form tells Formspree the language of the visitor, and has the trap for robots', () => {
  for (const lang of LANGS) {
    assert.ok(formOf(lang).includes(`name="_language" value="${lang}"`), lang);
    assert.match(formOf(lang), /name="_gotcha"[^>]* tabindex="-1"/);
  }
});

test('the footer of every page gives the email address', () => {
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const html = page(p.id, lang);
    assert.ok(html.slice(html.indexOf('<footer')).includes(`href="mailto:${EMAIL}"`), `${p.id}/${lang}`);
  }
});

test('the policy tells what happens to what the two forms send', () => {
  for (const lang of LANGS) {
    const policy = page('privacy', lang).match(/<main[\s\S]*<\/main>/)[0];
    assert.ok(policy.includes('href="https://formspree.io/legal/privacy-policy/"'), lang);
    assert.match(policy, { en: /form that opens when you press our email address[\s\S]*Both forms work with Formspree/, es: /formulario que se abre al pulsar nuestro correo[\s\S]*Los dos formularios funcionan con Formspree/ }[lang], lang);
    assert.doesNotMatch(policy, /no page asks for your name|ninguna página te pide|no accounts, forms|no tiene cuentas, formularios/, lang);
  }
});

test('a form that posts to any other server stops the build', () => {
  const ok = '<!doctype html>\n<meta charset="utf-8"><h1>A</h1>';
  assert.deepEqual(checkOutput('a.html', `${ok}<form action="${CONTACT_FORM}" method="post"></form>`, () => true), []);
  for (const bad of ['https://formspree.io/f/other', '//evil.example/x', `${CONTACT_FORM}x`]) {
    assert.equal(checkOutput('a.html', `${ok}<form action="${bad}" method="post"></form>`, () => true).length, 1, bad);
  }
});

/** Runs assets/js/contact.js in a fake browser and sends the form. `answer`: the response, or null without a connection. */
async function send(answer, times = 1) {
  const sentences = { 'data-sending': 'sending', 'data-invalid': 'invalid', 'data-busy': 'busy', 'data-failed': 'failed' };
  const seen = { requests: [], prevented: 0, plain: 0, focused: 0, attrs: {}, status: { textContent: '' } };
  const button = { setAttribute: (k, v) => { seen.attrs[k] = v; }, removeAttribute: (k) => { delete seen.attrs[k]; } };
  const done = { hidden: true, focus: () => { seen.focused += 1; }, scrollIntoView: ({ block }) => { seen.block = block; } };
  let onSubmit;
  const form = {
    action: CONTACT_FORM, hidden: false,
    getAttribute: (k) => sentences[k] ?? null,
    querySelector: (s) => (s === '[data-contact-send]' ? button : seen.status),
    addEventListener: (type, listener) => { onSubmit = listener; },
    submit: () => { seen.plain += 1; },
    parentNode: { querySelector: () => done },
  };
  const window = {
    FormData: class {},
    fetch: (url, options) => { seen.requests.push({ url, options }); return answer ? Promise.resolve(answer) : Promise.reject(new Error('offline')); },
  };
  const document = { querySelectorAll: () => [form] };
  vm.runInContext(SOURCE, vm.createContext({ window, document }));
  for (let i = 0; i < times; i += 1) onSubmit({ preventDefault: () => { seen.prevented += 1; } });
  await new Promise((resolve) => { setImmediate(resolve); });
  return { ...seen, form, done };
}

test('a message that arrives: the form gives way to the thanks, once', async () => {
  const { requests, form, done, focused, block, prevented, plain } = await send({ ok: true, status: 200 }, 2);
  assert.equal(requests.length, 1, 'pressing twice sends one message');
  assert.equal(requests[0].url, CONTACT_FORM);
  assert.equal(requests[0].options.method, 'POST');
  assert.equal(requests[0].options.headers.Accept, 'application/json');
  assert.deepEqual([form.hidden, done.hidden, focused, prevented, plain], [true, false, 1, 2, 0]);
  assert.equal(block, 'center', 'the thanks are not left under the bar');
});

test('a message that does not arrive: the visitor reads why, keeps the text and can try again', async () => {
  for (const [answer, why] of [[{ ok: false, status: 422 }, 'invalid'], [{ ok: false, status: 429 }, 'busy'], [{ ok: false, status: 500 }, 'failed'], [null, 'failed']]) {
    const { form, done, status, attrs, plain } = await send(answer);
    assert.equal(status.textContent, why);
    assert.deepEqual([form.hidden, done.hidden, plain], [false, true, 0], why);
    assert.equal(attrs['aria-disabled'], undefined, why);
  }
});

test('when Formspree wants the visitor on its own page, the form is posted the plain way', async () => {
  const { plain, done, status } = await send({ ok: false, status: 403 });
  assert.deepEqual([plain, done.hidden, status.textContent], [1, true, '']);
});

test('a visitor who cannot send the form reads the email address', () => {
  for (const lang of LANGS) assert.ok(formOf(lang).match(/data-failed="([^"]*)"/)[1].includes(EMAIL), lang);
});

/** Runs assets/js/write.js in a fake browser on a page with an address in the footer and another next to an excursion. */
function popup() {
  const control = (value = '') => ({ value, textContent: value, attrs: {}, listeners: {}, hidden: false, getAttribute(k) { return this.attrs[k] ?? null; }, addEventListener(type, f) { this.listeners[type] = f; } });
  const [done, title, text, message, subject, close, which, day] = [control(), control('Write'), control('General'), control(), control('Mensaje'), control(), control(), control()];
  const trip = Object.assign(control(), { hidden: true, disabled: true, attrs: { 'data-text': 'Trip', 'data-subject': 'Reserva' }, querySelector: (s) => (s.includes('excursion') ? which : day) });
  const form = Object.assign(control(), { attrs: { 'data-form': CONTACT_FORM.split('/').pop() }, resets: 0, reset() { this.resets += 1; message.value = ''; }, querySelector: () => subject });
  const parts = { 'contact-form': form, 'contact-done': done, 'write-title': title, 'write-text': text, 'write-message': message, 'write-trip': trip, 'write-close': close };
  const dialog = Object.assign(control(), { open: false, showModal() { this.open = true; }, close() { this.open = false; }, querySelector: (s) => parts[s.slice(6, -1)] });
  const footer = control();
  const ride = Object.assign(control(), { attrs: { 'data-excursion': 'Cabalgata', 'data-name': 'Horseback Riding', 'data-message': 'Hello!' } });
  const document = { querySelector: () => dialog, querySelectorAll: () => [footer, ride] };
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/write.js'), 'utf8'), vm.createContext({ document }));
  const press = (link, keys = {}) => { let prevented = false; link.listeners.click({ preventDefault: () => { prevented = true; }, ...keys }); return prevented; };
  return { done, title, text, message, subject, close, which, day, trip, form, dialog, footer, ride, press };
}

test('pressing the address opens the popup instead of the email program, and the form goes to Formspree', () => {
  const p = popup();
  assert.equal(p.form.action, CONTACT_FORM);
  assert.equal(p.press(p.footer), true);
  assert.deepEqual([p.dialog.open, p.title.textContent, p.text.textContent, p.subject.value, p.message.value, p.trip.disabled], [true, 'Write', 'General', 'Mensaje', '', true]);
  p.close.listeners.click();
  assert.equal(p.dialog.open, false);
  assert.equal(p.press(p.footer, { ctrlKey: true }), false, 'opening it in another tab is left to the browser');
});

test('next to an excursion the popup names it, asks for the day from today on, and forgets it afterwards', () => {
  const p = popup();
  p.press(p.ride);
  assert.deepEqual([p.title.textContent, p.text.textContent, p.subject.value, p.which.value, p.message.value], ['Horseback Riding', 'Trip', 'Reserva', 'Cabalgata', 'Hello!']);
  assert.deepEqual([p.trip.hidden, p.trip.disabled], [false, false]);
  assert.match(p.day.min, /^\d{4}-\d{2}-\d{2}$/);
  p.press(p.footer);
  assert.deepEqual([p.title.textContent, p.subject.value, p.which.value, p.message.value, p.trip.hidden, p.trip.disabled], ['Write', 'Mensaje', '', '', true, true]);
});

test('what the visitor wrote stays when the popup is closed, and after sending it starts again', () => {
  const p = popup();
  p.press(p.ride);
  p.message.value = 'Can my son come?';
  p.press(p.ride);
  assert.deepEqual([p.message.value, p.form.resets], ['Can my son come?', 0]);
  p.form.hidden = true; // contact.js, when the message arrives
  p.press(p.footer);
  assert.deepEqual([p.form.hidden, p.done.hidden, p.form.resets, p.message.value], [false, true, 1, '']);
});

test('pressing outside closes the popup, but not ending there a selection of text', () => {
  const p = popup();
  const at = (from, to) => { p.press(p.footer); p.dialog.listeners.mousedown({ target: from }); p.dialog.listeners.click({ target: to }); return p.dialog.open; };
  assert.deepEqual([at(p.dialog, p.dialog), at(p.message, p.dialog), at(p.message, p.message)], [false, true, true]);
});
