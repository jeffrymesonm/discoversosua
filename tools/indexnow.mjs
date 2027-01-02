/**
 * indexnow.mjs — Tells the search engines of IndexNow (Bing, which ChatGPT and Copilot search with,
 * Yandex, Seznam and others) which pages exist, so they do not wait for the next crawl. Google does
 * not take part: it reads sitemap.xml.
 *
 * Run it after publishing, never before: `node tools/indexnow.mjs`. The engines check that the site
 * serves the key file the build writes (<key>.txt); so does this script before it sends anything.
 *
 * `node tools/indexnow.mjs --gone <address> ...` tells them instead that those addresses no longer
 * exist (pages of earlier owners of the domain that a search engine still lists).
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE_PAGES, LANGS, ORIGIN, INDEXNOW_KEY, pagePath } from '../src/site.mjs';
import { absoluteUrl } from './lib/seo.mjs';

const ENDPOINT = 'https://api.indexnow.org/indexnow';

/**
 * What is sent: the site, its key and every page in both languages.
 * @returns {{host: string, key: string, keyLocation: string, urlList: string[]}} The request body.
 */
export function submission() {
  return {
    host: new URL(ORIGIN).hostname,
    key: INDEXNOW_KEY,
    keyLocation: absoluteUrl(`/${INDEXNOW_KEY}.txt`),
    urlList: SITE_PAGES.flatMap((page) => LANGS.map((lang) => absoluteUrl(pagePath(page.id, lang)))),
  };
}

/**
 * What is sent about addresses that no longer exist.
 * @param {string[]} urls - Full addresses on the domain of the site.
 * @returns {{host: string, key: string, keyLocation: string, urlList: string[]}} The request body.
 * @throws {Error} When there are none, or one is a page of the site or on another domain.
 */
export function goneSubmission(urls) {
  const site = submission();
  if (!urls.length) throw new Error('No addresses to send');
  for (const url of urls) {
    if (new URL(url).hostname !== site.host) throw new Error(`${url} is not an address of ${site.host}`);
    if (site.urlList.includes(url)) throw new Error(`${url} is a page of the site`);
  }
  return { ...site, urlList: urls };
}

/**
 * Checks that every address answers as the notice says.
 * @param {string[]} urls - Full addresses.
 * @param {number[]} expected - The HTTP statuses allowed.
 * @param {typeof fetch} [ask] - How to request them.
 * @throws {Error} On the first address that answers something else.
 */
export async function checkAnswers(urls, expected, ask = fetch) {
  for (const url of urls) {
    const { status } = await ask(url, { method: 'HEAD' });
    if (!expected.includes(status)) throw new Error(`${url} answers ${status}`);
  }
}

/**
 * Sends a notice.
 * @param {ReturnType<typeof submission>} body - What to send.
 * @param {number[]} expected - The HTTP statuses its addresses must answer.
 * @returns {Promise<number>} How many addresses were sent.
 * @throws {Error} When the key is not published yet, an address answers something else or the request is refused.
 */
async function submit(body, expected) {
  const key = await fetch(body.keyLocation);
  if (!key.ok || (await key.text()).trim() !== body.key) throw new Error(`${body.keyLocation} is not published yet`);
  await checkAnswers(body.urlList, expected);
  const response = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
  if (!response.ok) throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
  return body.urlList.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [option, ...urls] = process.argv.slice(2);
  try {
    if (option && option !== '--gone') throw new Error(`Unknown option: ${option}`);
    const sent = option ? await submit(goneSubmission(urls), [404, 410]) : await submit(submission(), [200]);
    console.log(`${sent} ${option ? 'addresses that no longer exist' : 'pages'} sent to IndexNow.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
