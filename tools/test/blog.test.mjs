import { test, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { build } from '../build.mjs';
import { submission } from '../indexnow.mjs';
import { checkEntries } from '../lib/data-check.mjs';
import { ROOT } from '../lib/image-size.mjs';
import { POSTS, postPageId } from '../../src/data/blog/index.mjs';
import { hasPhoto } from '../../src/data/media.mjs';
import { neededPhoto } from '../../src/data/photos-needed.mjs';
import { rich, plain } from '../../src/rich-text.mjs';
import { PAGES, SITE_PAGES, LANGS, ORIGIN, INDEXNOW_KEY, pageFile, pagePath, relativeHref } from '../../src/site.mjs';

let outDir;
const read = (rel) => fs.readFileSync(path.join(outDir, rel), 'utf8');
const page = (id, lang) => read(pageFile(id, lang));
const unescape = (s) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const graphOf = (html) => JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const versions = POSTS.flatMap((post) => LANGS.map((lang) => [post, lang, `${post.id}/${lang}`]));

before(() => {
  outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ds-blog-'));
  build({ root: ROOT, outDir });
});

test('at least five posts, among them how to get to Samaná and public transport', () => {
  assert.ok(POSTS.length >= 5);
  for (const id of ['history', 'samana', 'transport']) assert.ok(POSTS.some((post) => post.id === id), id);
  assert.deepEqual(checkEntries('blog', POSTS), []);
});

test('titles and descriptions fit in a search result', () => {
  for (const [post, lang, name] of versions) {
    assert.ok(post.title[lang].length <= 60, `${name} title is ${post.title[lang].length}`);
    const { length } = post.description[lang];
    assert.ok(length >= 100 && length <= 160, `${name} description is ${length}`);
  }
});

test('each post has its own address in each language, without accents', () => {
  for (const lang of LANGS) {
    for (const post of POSTS) assert.match(post.slug[lang], /^[a-z0-9]+(-[a-z0-9]+)*$/, `${post.id}/${lang}`);
    assert.equal(new Set(POSTS.map((post) => post.slug[lang])).size, POSTS.length);
  }
});

test('the short answer stands on its own: a few plain sentences', () => {
  for (const [post, lang, name] of versions) {
    const answer = post.answer[lang];
    assert.equal(plain(answer), answer, `${name} has markup`);
    const words = answer.split(/\s+/).length;
    assert.ok(words >= 30 && words <= 90, `${name} answer has ${words} words`);
  }
});

test('every post cites at least two public sources, by name', () => {
  for (const post of POSTS) {
    const named = post.sources.filter((s) => /^https?:\/\//.test(s.url) && s.name.en && s.name.es);
    assert.ok(named.length >= 2, post.id);
  }
});

/** The prices of the horse ranch, from its own list: the seven rides and the pickup. */
const RANCH_RIDES = [50, 50, 65, 69, 110, 115, 169];
const RANCH_PICKUP = [10, 15, 20];

test('no fares and no phone numbers: the only prices are those the user asked for, of the horse ranch', () => {
  const allowed = new RegExp(`US\\$(${[...RANCH_RIDES, ...RANCH_PICKUP].join('|')})\\b`, 'g');
  const texts = POSTS.map(({ sources, ...post }) => (post.id === 'horse-ranch' ? JSON.stringify(post).replace(allowed, '') : JSON.stringify(post)));
  assert.doesNotMatch(texts.join('\n'), /US\$|RD\$|DOP|€|\$\s?\d|\d+ (pesos|dollars|dólares)|\b(809|829|849)\b|\+1/);
});

test('the horse ranch: its seven rides with their prices, the pickup in Sosúa and how to book, and the guide’s own ride apart', () => {
  const post = POSTS.find((p) => p.id === 'horse-ranch');
  const { table } = post.sections.flatMap((s) => s.body).find((b) => b.table);
  assert.deepEqual(table.rows.map((row) => row[2]), RANCH_RIDES.map((usd) => `US$${usd}`));
  for (const lang of LANGS) {
    const html = unescape(page(postPageId(post.id), lang));
    for (const text of ['105 kg', 'Veragua', 'href="https://www.ranchoelcontento.com/kontakt/"', `href="${relativeHref(postPageId(post.id), lang, 'excursions/horseback', lang)}"`]) assert.ok(html.includes(text), `${lang}: ${text}`);
    for (const usd of [20, Math.min(...RANCH_RIDES), Math.max(...RANCH_RIDES)]) assert.ok(post.answer[lang].includes(`US$${usd}`), `${lang}: ${usd}`);
  }
});

test('the diving article offers Superior Dive: the first dive, the course, how to book and the map', () => {
  for (const lang of LANGS) {
    const html = unescape(page(postPageId('reefs'), lang));
    const section = html.match(/id="superior-dive"[\s\S]*?<\/section>/)?.[0];
    assert.ok(section, lang);
    assert.ok(section.includes('href="https://superiordivesosua.com/scuba-diving-in-sosua-contact-us-at-superior-dive-sosua/"'), lang);
    assert.ok(section.includes('href="https://superiordivesosua.com/pricing-diving-sosua-dominican-republic-cabarete-puerto-plata/"'), lang);
    assert.ok(section.includes('href="https://www.google.com/maps/search/?api=1&query=Superior%20Dive%20Sosua"'), lang);
    for (const fact of lang === 'en' ? [/9 meters/, /Open Water/, /18 meters/, /know how to swim/] : [/9 metros/, /Open Water/, /18 metros/, /saber nadar/]) assert.match(section, fact, lang);
  }
});

test('rich text: an address with "&" is escaped once', () => {
  assert.equal(rich('[M](https://example.com/?a=1&b=2)', { pageId: postPageId('reefs'), lang: 'en' }), '<a href="https://example.com/?a=1&amp;b=2" rel="noopener">M</a>');
});

test('tables: every row has a cell for each heading', () => {
  for (const post of POSTS) for (const { table } of post.sections.flatMap((s) => s.body)) {
    if (table) for (const row of table.rows) assert.equal(row.length, table.head.length, `${post.id}: ${table.caption.en}`);
  }
});

test('photos are listed with what they show or as still to take, and pages exist', () => {
  for (const post of POSTS) {
    for (const file of [post.photo, ...post.sections.flatMap((s) => s.body).map((b) => b.photo).filter(Boolean)]) assert.ok(hasPhoto(file) || neededPhoto(file), file);
    for (const id of [...post.pages, ...post.next.map((n) => n.page)]) assert.ok(PAGES.some((p) => p.id === id), `${post.id}: ${id}`);
    assert.ok(post.pages.length > 0, `${post.id}: no page of the guide links to it`);
  }
});

test('rich text: bold, links by id, and unknown targets stop the build', () => {
  const from = { pageId: postPageId('samana'), lang: 'es' };
  assert.equal(rich('**A & B** y [C](page:tips#motorbikes)', from), `<strong>A &amp; B</strong> y <a href="${relativeHref(from.pageId, 'es', 'tips', 'es')}#motorbikes">C</a>`);
  assert.match(rich('[D](post:transport)', from), /<a href="\.\.\/[a-z-]+\/">D<\/a>/);
  assert.match(rich('[E](https://example.org/)', from), /rel="noopener">E</);
  assert.throws(() => rich('[F](page:nope)', from), /Unknown page/);
  assert.throws(() => rich('[G](http://example.org/)', from), /unknown link target/);
  assert.equal(plain('**A** y [C](page:tips)'), 'A y C');
});

test('a post page: its heading, answer, contents, questions and sources are visible', () => {
  for (const [post, lang, name] of versions) {
    const html = page(postPageId(post.id), lang);
    const body = unescape(html.slice(html.indexOf('<main'), html.indexOf('</main>')));
    for (const text of [post.h1[lang], post.answer[lang], ...post.sections.map((s) => s.heading[lang]), ...post.faqs.flatMap((f) => [f.question[lang], f.answer[lang]]), ...post.sources.filter((s) => s.url).map((s) => s.name[lang])]) assert.ok(body.includes(text), `${name}: ${text}`);
    for (const s of post.sections) assert.ok(html.includes(`<li><a href="#${s.id}">`) && html.includes(`<section id="${s.id}"`), `${name}#${s.id}`);
    assert.doesNotMatch(body, /\*\*|\]\((page|post|https)/, `${name} shows its markup`);
  }
});

test('a post page is an article for search engines, with its trail and its translation', () => {
  for (const [post, lang, name] of versions) {
    const id = postPageId(post.id);
    const html = page(id, lang);
    const url = `${ORIGIN}${pagePath(id, lang)}`;
    assert.ok(html.includes(`<link rel="canonical" href="${url}">`), name);
    for (const other of LANGS) assert.ok(html.includes(`hreflang="${other}" href="${ORIGIN}${pagePath(id, other)}"`), name);
    assert.ok(html.includes('<meta property="og:type" content="article">') && html.includes(`article:published_time" content="${post.published}"`), name);
    const nodes = graphOf(html);
    const article = nodes.find((n) => n['@type'] === 'BlogPosting');
    assert.equal(article.headline, post.h1[lang]);
    assert.equal(article.abstract, post.answer[lang]);
    assert.equal(article.datePublished, post.published);
    assert.ok(article.dateModified >= article.datePublished, name);
    assert.ok(article.wordCount >= 300, `${name} has ${article.wordCount} words`);
    assert.equal(article.citation.length, post.sources.filter((s) => s.url).length);
    assert.ok(nodes.some((n) => n['@id'] === article.author['@id']), name);
    const crumbs = nodes.find((n) => n['@type'] === 'BreadcrumbList').itemListElement;
    assert.deepEqual(crumbs.map((c) => c.item), [`${ORIGIN}${pagePath('home', lang)}`, `${ORIGIN}${pagePath('blog', lang)}`, url]);
  }
});

test('the blog page lists every post; the home page shows three and leads to it', () => {
  for (const lang of LANGS) {
    const cards = (html) => [...html.matchAll(/class="post-card__link" href="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(cards(page('blog', lang)), POSTS.map((post) => relativeHref('blog', lang, postPageId(post.id), lang)));
    assert.equal(graphOf(page('blog', lang)).find((n) => n['@type'] === 'Blog').blogPost.length, POSTS.length);
    const home = page('home', lang).match(/<section class="section" id="articles"[\s\S]*?<\/section>/)[0];
    assert.equal(cards(home).length, 3);
    assert.ok(home.includes(`href="${relativeHref('home', lang, 'blog', lang)}"`));
  }
});

test('pages of the guide link to the posts about them, and every page to the blog', () => {
  for (const lang of LANGS) {
    for (const post of POSTS) for (const id of post.pages) assert.ok(page(id, lang).includes(`class="post-card__link" href="${relativeHref(id, lang, postPageId(post.id), lang)}"`), `${id} → ${post.id}`);
    for (const p of SITE_PAGES) assert.ok(page(p.id, lang).includes(`<a class="footer-link" href="${relativeHref(p.id, lang, 'blog', lang)}"`), p.id);
  }
});

test('every link to a part of a page finds it', () => {
  const ids = new Map();
  const idsOf = (file) => {
    if (!ids.has(file)) ids.set(file, new Set([...read(file).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
    return ids.get(file);
  };
  for (const p of SITE_PAGES) for (const lang of LANGS) {
    const file = pageFile(p.id, lang);
    for (const [, href, anchor] of read(file).matchAll(/<a\b[^>]*href="([^"#:]*)#([^"]+)"/g)) {
      const target = href ? path.posix.join(path.posix.dirname(file), href.split('?')[0], 'index.html') : file;
      assert.ok(idsOf(target).has(anchor), `${file}: ${href}#${anchor}`);
    }
  }
});

test('a feed per language, found from every page', () => {
  for (const lang of LANGS) {
    const file = lang === 'en' ? 'feed.xml' : 'es/feed.xml';
    const xml = read(file);
    assert.match(xml, /^<\?xml version="1\.0"/);
    assert.equal(xml.split('<item>').length - 1, POSTS.length);
    for (const post of POSTS) assert.ok(xml.includes(`<link>${ORIGIN}${pagePath(postPageId(post.id), lang)}</link>`), post.id);
    assert.ok(xml.includes('<pubDate>Tue, 22 Dec 2026 00:00:00 GMT</pubDate>'));
    for (const id of ['home', 'tips']) assert.match(page(id, lang), new RegExp(`<link rel="alternate" type="application/rss\\+xml"[^>]*href="${ORIGIN}/${file}">`));
  }
});

test('llms.txt gives the short answer of every post', () => {
  const llms = read('llms.txt');
  for (const post of POSTS) assert.ok(llms.includes(post.answer.en) && llms.includes(`${ORIGIN}${pagePath(postPageId(post.id), 'es')}`), post.id);
});

test('IndexNow: the key is published and every page is in the notice', () => {
  assert.match(INDEXNOW_KEY, /^[0-9a-f]{32}$/);
  assert.equal(read(`${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);
  const notice = submission();
  assert.equal(notice.host, new URL(ORIGIN).hostname);
  assert.equal(notice.keyLocation, `${ORIGIN}/${INDEXNOW_KEY}.txt`);
  assert.equal(notice.urlList.length, SITE_PAGES.length * LANGS.length);
});

test('the articles about trips lead to the excursions from their text, in both languages', () => {
  for (const id of ['beaches', 'rainy-days', 'transport', 'reefs', 'damajagua', 'horse-ranch', 'three-days', 'with-kids']) {
    const { sections } = POSTS.find((post) => post.id === id);
    for (const lang of ['en', 'es']) {
      const texts = [];
      JSON.stringify(sections, (key, value) => { if (key === lang) texts.push(value); return value; });
      assert.match(texts.join(' '), /\]\(page:excursions/, `${id}: ${lang}`);
    }
  }
});
