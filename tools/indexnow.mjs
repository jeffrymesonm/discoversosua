/**
 * indexnow.mjs — Tells the search engines of IndexNow (Bing, which ChatGPT and Copilot search with,
 * Yandex, Seznam and others) which pages exist, so they do not wait for the next crawl. Google does
 * not take part: it reads sitemap.xml.
 *
 * Run it after publishing, never before: `node tools/indexnow.mjs`. The engines check that the site
 * serves the key file the build writes (<key>.txt); so does this script before it sends anything.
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
 * Sends the pages.
 * @returns {Promise<number>} How many were sent.
 * @throws {Error} When the key or a page is not published yet, or the request is refused.
 */
async function submit() {
  const body = submission();
  const key = await fetch(body.keyLocation);
  if (!key.ok || (await key.text()).trim() !== body.key) throw new Error(`${body.keyLocation} is not published yet`);
  for (const url of body.urlList) {
    const page = await fetch(url, { method: 'HEAD' });
    if (!page.ok) throw new Error(`${url} answers ${page.status}`);
  }
  const response = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
  if (!response.ok) throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
  return body.urlList.length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  submit().then((n) => console.log(`${n} pages sent to IndexNow.`), (error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
