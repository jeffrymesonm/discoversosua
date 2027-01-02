/**
 * indexnow-gone.test.mjs — Telling the search engines that an address no longer exists. The domain had other owners
 * before, and Bing still lists their pages; a notice about them must never include a page of this site.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { submission, goneSubmission, checkAnswers } from '../indexnow.mjs';
import { ORIGIN } from '../../src/site.mjs';

const OLD = `${ORIGIN}/an-old-page/`;

test('the notice about old addresses carries only them, with the key of the site', () => {
  const { host, key, keyLocation } = submission();
  assert.deepEqual(goneSubmission([OLD]), { host, key, keyLocation, urlList: [OLD] });
});

test('a page of this site, another domain or an empty list are refused', () => {
  assert.throws(() => goneSubmission([OLD, submission().urlList[0]]), /is a page of the site/);
  assert.throws(() => goneSubmission(['https://example.com/an-old-page/']), /is not an address of/);
  assert.throws(() => goneSubmission([]), /No addresses/);
});

test('an address is sent only when it answers what the notice says', async () => {
  const answering = (status) => async () => ({ status });
  await checkAnswers([OLD], [404, 410], answering(404));
  await assert.rejects(checkAnswers([OLD], [404, 410], answering(200)), /an-old-page\/ answers 200/);
  await assert.rejects(checkAnswers([OLD], [200], answering(404)), /an-old-page\/ answers 404/);
});
