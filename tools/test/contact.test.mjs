import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { build } from '../build.mjs';
import { checkOutput } from '../lib/output-check.mjs';
import { ROOT } from '../lib/image-size.mjs';
import { BRAND, CONTACT_FORM, EMAIL, LANGS, SITE_PAGES, pageFile, relativeHref } from '../../src/site.mjs';

const SOURCE = fs.readFileSync(path.join(ROOT, 'assets/js/contact.js'), 'utf8');
let outDir;
const page = (id, lang) => fs.readFileSync(path.join(outDir, pageFile(id, lang)), 'utf8');
const formOf = (lang) => page('home', lang).match(/<form class="contact[\s\S]*?<\/form>/)[0];

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'contact-build-'));
  build({ root: ROOT, outDir });
});

test('the home page has the form, which works without JavaScript', () => {
  assert.equal(CONTACT_FORM, 'https://formspree.io/f/xjyrjqko');
  for (const lang of LANGS) {
    const form = formOf(lang);
    assert.ok(form.includes(`action="${CONTACT_FORM}" method="post"`), lang);
    for (const name of ['name', 'email', 'message']) {
      const [, id] = form.match(new RegExp(`<(?:input|textarea)[^>]* id="([^"]+)" name="${name}"[^>]* required`)) ?? [];
      assert.ok(id && form.includes(`<label class="contact__label" for="${id}">`), `${lang}: ${name}`);
    }
    assert.match(form, /<input[^>]* name="email" type="email"/);
    assert.match(page('home', lang), /assets\/js\/contact\.js\?v=/);
  }
});

test('the message says which guide and language it comes from', () => {
  for (const lang of LANGS) {
    const form = formOf(lang);
    assert.ok(form.includes(`name="subject" value="Mensaje desde ${BRAND} (${lang.toUpperCase()})"`), lang);
    assert.ok(form.includes(`name="_language" value="${lang}"`), lang);
    assert.match(form, /name="_gotcha"[^>]* tabindex="-1"/);
  }
});

test('the footer of every page leads to the form', () => {
  const label = { en: 'Contact', es: 'Contacto' };
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const html = page(p.id, lang);
    const link = html.slice(html.indexOf('<footer')).match(new RegExp(`<a class="footer-link" href="([^"]*)">(?:(?!</a>)[\\s\\S])*<span>${label[lang]}</span></a>`));
    assert.equal(link?.[1], `${relativeHref(p.id, lang, 'home', lang)}#contact`, `${p.id}/${lang}`);
  }
  for (const lang of LANGS) assert.match(page('home', lang), /<section class="section" id="contact"/);
});

test('the form links the privacy policy, and the policy tells what happens to a message', () => {
  for (const lang of LANGS) {
    assert.ok(formOf(lang).includes(`href="${relativeHref('home', lang, 'privacy', lang)}#data-we-receive"`), lang);
    const policy = page('privacy', lang).match(/<main[\s\S]*<\/main>/)[0];
    assert.ok(policy.includes('href="https://formspree.io/legal/privacy-policy/"'), lang);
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
  };
  const window = {
    FormData: class {},
    fetch: (url, options) => { seen.requests.push({ url, options }); return answer ? Promise.resolve(answer) : Promise.reject(new Error('offline')); },
  };
  const document = { querySelector: (s) => (s === '[data-contact-form]' ? form : done) };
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
