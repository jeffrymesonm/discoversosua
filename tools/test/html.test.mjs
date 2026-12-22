import { test } from 'node:test';
import assert from 'node:assert/strict';
import { esc, attr } from '../lib/html.mjs';
import { t } from '../../src/text.mjs';

test('esc escapes text nodes', () => {
  assert.equal(esc('<a & b>'), '&lt;a &amp; b&gt;');
});

test('attr escapes double quotes too', () => {
  assert.equal(attr('"x" & <y>'), '&quot;x&quot; &amp; &lt;y&gt;');
});

test('t picks the language and refuses an empty one', () => {
  assert.equal(t({ en: 'Hi', es: 'Hola' }, 'es'), 'Hola');
  assert.throws(() => t({ en: 'Hi', es: '' }, 'es'), /Missing es text/);
  assert.throws(() => t({ en: 'Hi' }, 'es'), /Missing es text/);
});
