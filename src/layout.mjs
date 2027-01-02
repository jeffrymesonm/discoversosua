/**
 * layout.mjs — The page shell around every page's <main>: <head> (meta, AdSense's tag, SEO, social
 * previews and the page's JSON-LD graph, fonts, styles),
 * the fixed bar with the full-screen menu and the EN/ES switch, the footer with the giant
 * handwritten brand, and the notice that asks before counting visits. Its links lead to real pages.
 * The layout adds no <h1>: each page brings exactly one.
 */
import { esc, attr } from '../tools/lib/html.mjs';
import { seoHeadTags, jsonLdScript, absoluteUrl } from '../tools/lib/seo.mjs';
import { graph, webPageNode, breadcrumbNode } from '../tools/lib/schema.mjs';
import { feedLink } from '../tools/lib/feed.mjs';
import { imageSize } from '../tools/lib/image-size.mjs';
import { BRAND, LOGO, SISTER, PAGES, LANGS, ORIGIN, ANALYTICS_ID, ADSENSE_CLIENT, ADSENSE_SCRIPT, relativeHref, rootPrefix } from './site.mjs';
import { ui } from './i18n/ui.mjs';
import { t } from './text.mjs';
import { media, shareImage } from './data/media.mjs';
import { emailLink } from './email-link.mjs';
import { writeDialog } from './components.mjs';

/** Scripts every page loads, in order; a page's own scripts go before "menu". */
const COMMON_SCRIPTS = { before: ['fit-text', 'words'], after: ['menu', 'scroll-effects', 'reveal', 'footer-year', 'analytics', 'write', 'contact'] };

/**
 * Google AdSense: the account the site belongs to, and its tag, which shows the ads that the AdSense
 * account allows. Every page of the guide carries both; 404.html does not, since Google does not
 * allow ads on error pages.
 */
const ADSENSE = `<meta name="google-adsense-account" content="${ADSENSE_CLIENT}">
  <script async src="${ADSENSE_SCRIPT}" crossorigin="anonymous"></script>`;

/**
 * The icon files at the site root: the tab, bookmarks and Google's results show them. Search engines
 * ask for an address that does not change, so they are linked without a content version.
 */
const ICONS = [
  { rel: 'icon', file: 'favicon.ico', attrs: 'sizes="48x48"' },
  { rel: 'icon', file: 'favicon.svg', attrs: 'type="image/svg+xml" sizes="any"' },
  { rel: 'icon', file: 'favicon-96x96.png', attrs: 'type="image/png" sizes="96x96"' },
  { rel: 'apple-touch-icon', file: 'apple-touch-icon.png', attrs: 'sizes="180x180"' },
];

/**
 * The logo image. It has no alt text of its own: the link around it names the brand.
 * @param {string} prefix - Path back to the site root.
 * @returns {string} The tag.
 */
function logo(prefix) {
  const { width, height } = imageSize(LOGO);
  return `<img class="site-nav__logo-img" src="${attr(prefix + LOGO)}" width="${width}" height="${height}" alt="" decoding="async">`;
}

/**
 * Before first paint: flags JavaScript (the CSS hides what the scripts animate in) and shows the
 * hero anyway after a few seconds if the scripts never run (later on the home page while the
 * opening plays). Inner pages also mark the session as seen, so a visitor who arrives on an inner
 * page does not get the opening when they go to the home page afterwards.
 * @param {string} pageId - Current page.
 * @returns {string} The inline script.
 */
function headScript(pageId) {
  const markSeen = pageId === 'home' ? '' : `
      try { window.sessionStorage.setItem('ds-intro-seen', '1'); } catch (error) { /* no storage */ }`;
  return `<script>
    (function (root) {
      root.classList.add('js');${markSeen}
      setTimeout(function () { root.classList.add('hero-in'); }, root.classList.contains('is-preloading') ? 7000 : 3500);
    })(document.documentElement);
  </script>`;
}

/**
 * The EN/ES switch: links to the same page in each language, the current one marked.
 * @param {string} pageId - Current page.
 * @param {string} lang - Current language.
 * @param {'short'|'long'} form - "EN" in the bar, "English" in the menu.
 * @returns {string} The options.
 */
function langOptions(pageId, lang, form) {
  return LANGS.map((other) => {
    const label = form === 'short' ? other.toUpperCase() : ui(`lang.${other}`, lang);
    const current = other === lang ? ' aria-current="true"' : '';
    return `<a class="lang-switch__option" href="${attr(relativeHref(pageId, lang, pageId, other))}" hreflang="${other}" lang="${other}"${current}>${esc(label)}</a>`;
  }).join('\n          ');
}

/**
 * The fixed bar and the full-screen menu.
 * @param {string} pageId - Current page.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
function header(pageId, lang) {
  const href = (id) => attr(relativeHref(pageId, lang, id, lang));
  const links = PAGES.map((p, i) => {
    const current = p.id === pageId ? ' aria-current="page"' : pageId.startsWith(`${p.id}/`) ? ' aria-current="true"' : '';
    return `<li class="menu__item">
          <a class="menu__link" href="${href(p.id)}"${current} style="--i: ${i}">
            <span class="menu__label">${esc(ui(`nav.${p.id}`, lang))}</span>
            <svg class="menu__icon" aria-hidden="true" focusable="false"><use href="#icon-arrow"></use></svg>
          </a>
        </li>`;
  }).join('\n        ');
  return `<header class="site-nav" data-menu-root>
    <div class="site-nav__bar container">
      <a class="site-nav__logo" href="${href('home')}" aria-label="${attr(ui('nav.homeLabel', lang))}">${logo(rootPrefix(pageId, lang))}</a>
      <div class="site-nav__actions">
        <div class="lang-switch card glass" role="group" aria-label="${attr(ui('nav.language', lang))}">
          ${langOptions(pageId, lang, 'short')}
        </div>
        <a class="btn btn--primary site-nav__cta" href="${href('excursions')}">${esc(ui('nav.cta', lang))}</a>
        <button class="btn btn--primary menu-toggle" type="button" aria-expanded="false" aria-controls="site-menu"
                aria-label="${attr(ui('menu.open', lang))}" data-label-open="${attr(ui('menu.open', lang))}" data-label-close="${attr(ui('menu.close', lang))}" data-menu-toggle>
          <span class="menu-toggle__line"></span>
          <span class="menu-toggle__line"></span>
        </button>
      </div>
    </div>

    <nav class="menu" id="site-menu" aria-label="${attr(ui('nav.main', lang))}" data-menu inert>
      <ul class="menu__list">
        ${links}
      </ul>
      <div class="lang-switch lang-switch--menu" role="group" aria-label="${attr(ui('nav.language', lang))}">
          ${langOptions(pageId, lang, 'long')}
      </div>
    </nav>
  </header>`;
}

/**
 * The question about visit statistics (assets/js/analytics.js shows it and does what it says). It
 * comes early in the page so the keyboard reaches it first; the two answers look the same on purpose.
 * @param {string} pageId - Current page.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
function consentNotice(pageId, lang) {
  const answer = (value) => `<button class="btn btn--secondary consent__answer" type="button" data-consent-answer="${value}">${esc(ui(`consent.${value}`, lang))}</button>`;
  return `<section class="consent" aria-label="${attr(ui('consent.label', lang))}" data-consent data-id="${attr(ANALYTICS_ID)}" data-host="${attr(new URL(ORIGIN).hostname)}" data-menu-inert hidden>
    <p class="consent__text">${esc(ui('consent.text', lang))} <a href="${attr(relativeHref(pageId, lang, 'privacy', lang))}#visit-statistics">${esc(ui('consent.more', lang))}</a></p>
    <div class="consent__answers">
      ${answer('yes')}
      ${answer('no')}
    </div>
  </section>`;
}

/**
 * The footer: the giant brand, links to every page, both languages, who makes the guide, the
 * privacy policy and the cookie settings, the sister guide and the email address.
 * @param {string} pageId - Current page.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
function footer(pageId, lang) {
  const link = (id, href = relativeHref(pageId, lang, id, lang)) => `<li><a class="footer-link" href="${attr(href)}"><svg class="footer-link__icon" aria-hidden="true" focusable="false"><use href="#icon-chevron"></use></svg><span>${esc(ui(`nav.${id}`, lang))}</span></a></li>`;
  const langLink = (other) => `<li><a class="footer-link" href="${attr(relativeHref(pageId, lang, pageId, other))}" hreflang="${other}" lang="${other}"><svg class="footer-link__icon" aria-hidden="true" focusable="false"><use href="#icon-chevron"></use></svg><span>${esc(ui(`lang.${other}`, lang))}</span></a></li>`;
  const credits = link('photo-credits', `${relativeHref(pageId, lang, 'about', lang)}#photo-credits`);
  const cookies = `<li hidden><button class="footer-link" type="button" data-consent-open><svg class="footer-link__icon" aria-hidden="true" focusable="false"><use href="#icon-chevron"></use></svg><span>${esc(ui('footer.cookies', lang))}</span></button></li>`;
  return `<footer class="site-footer" data-menu-inert>
    <div class="container site-footer__inner">
      <p class="site-footer__brand display wordmark" data-fit="fill" aria-hidden="true">${esc(BRAND)}</p>
      <div class="site-footer__bottom">
        <nav class="site-footer__nav" aria-label="${attr(ui('footer.nav', lang))}">
          <ul class="footer-links" data-reveal>
            ${['eat', 'live-music', 'activities', 'excursions'].map((id) => link(id)).join('\n            ')}
          </ul>
          <ul class="footer-links" data-reveal style="--delay: 100ms">
            ${['getting-around', 'services', 'tips', 'blog', 'home'].map((id) => link(id)).join('\n            ')}
          </ul>
          <ul class="footer-links" data-reveal style="--delay: 200ms">
            ${[...LANGS.map(langLink), link('about'), credits, link('privacy'), cookies].join('\n            ')}
          </ul>
        </nav>
        <p class="site-footer__sister">${esc(ui('footer.sister', lang))} <a href="${attr(t(SISTER.url, lang))}" rel="noopener">${esc(SISTER.name)}</a></p>
        <p class="site-footer__contact">${esc(ui('footer.email', lang))} ${emailLink({ className: 'site-footer__email' })}</p>
        <p class="site-footer__legal">© <span data-year>2026</span> ${esc(BRAND)} · ${esc(ui('footer.note', lang))}</p>
      </div>
    </div>
  </footer>`;
}

/**
 * A whole page.
 * @param {{pageId: string, lang: string, title: string, description: string, main: string,
 *   jsonLd: object[], scripts: string[], styles?: string[], head?: string, bodyStart?: string,
 *   ogImage?: string, article?: {published: string, modified: string, section: string}}} page - jsonLd: the page's own nodes (the layout adds the WebPage and the
 *   breadcrumb); scripts/styles: file names without folder or extension;
 *   head: extra tags before the head script (the home's intro gate); bodyStart: markup before
 *   the bar (the home's opening); ogImage: path from the root (default: the page photo;
 *   the home page's while that one is still to take);
 *   article: the dates and topic of a blog post.
 * @returns {string} The HTML document.
 */
export function renderDocument({ pageId, lang, title, description, main, jsonLd, scripts, styles = [], head = '', bodyStart = '', ogImage, article }) {
  const prefix = rootPrefix(pageId, lang);
  const image = shareImage(ogImage || (pageId === 'home' ? 'assets/img/hero-poster.webp' : `assets/img/pages/${pageId}.webp`));
  const { width, height } = imageSize(image);
  const imageAlt = t(media(image).shows, lang);
  const nodes = [webPageNode({ pageId, lang, title, description, image }), breadcrumbNode(pageId, lang), ...jsonLd];
  const sheets = ['styles', ...styles].map((name) => `<link rel="stylesheet" href="${prefix}assets/css/${name}.css">`).join('\n  ');
  const order = [...COMMON_SCRIPTS.before, ...scripts.filter((s) => ![...COMMON_SCRIPTS.before, ...COMMON_SCRIPTS.after].includes(s)), ...COMMON_SCRIPTS.after];
  const scriptTags = [...new Set(order)].map((name) => `<script src="${prefix}assets/js/${name}.js"></script>`).join('\n  ');
  const ogType = article
    ? `<meta property="og:type" content="article">
  <meta property="article:published_time" content="${article.published}">
  <meta property="article:modified_time" content="${article.modified}">
  <meta property="article:section" content="${attr(article.section)}">`
    : '<meta property="og:type" content="website">';
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${attr(description)}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <meta name="theme-color" content="#f5f0e8">
  ${ADSENSE}
  ${ICONS.map(({ rel, file, attrs }) => `<link rel="${rel}" href="${prefix}${file}" ${attrs}>`).join('\n  ')}
  ${seoHeadTags({ pageId, lang })}
  ${feedLink(lang)}
  ${ogType}
  <meta property="og:site_name" content="${attr(BRAND)}">
  <meta property="og:title" content="${attr(title)}">
  <meta property="og:description" content="${attr(description)}">
  <meta property="og:image" content="${attr(absoluteUrl(`/${image}`))}">
  <meta property="og:image:type" content="image/webp">
  <meta property="og:image:width" content="${width}">
  <meta property="og:image:height" content="${height}">
  <meta property="og:image:alt" content="${attr(imageAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image:alt" content="${attr(imageAlt)}">
  ${head}${headScript(pageId)}
  <link rel="preload" href="${prefix}assets/fonts/shantell-sans.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${prefix}assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
  ${sheets}
  ${jsonLdScript(graph(nodes))}
</head>
<body>
  <svg class="sprite" aria-hidden="true" focusable="false">
    <symbol id="icon-arrow" viewBox="0 0 24 24">
      <path d="M7 7h10v10M7 17 17 7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>
    <symbol id="icon-chevron" viewBox="0 0 24 24">
      <path d="m9 18 6-6-6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </symbol>
  </svg>

  <div class="backdrop" aria-hidden="true">
    <div class="backdrop__shapes">
      <span class="backdrop__shape"></span>
      <span class="backdrop__shape"></span>
      <span class="backdrop__shape"></span>
      <span class="backdrop__shape"></span>
      <span class="backdrop__shape"></span>
    </div>
  </div>
  ${bodyStart}
  <a class="skip-link" href="#main">${esc(ui('nav.skip', lang))}</a>

  ${consentNotice(pageId, lang)}

  ${header(pageId, lang)}

  ${main}

  ${footer(pageId, lang)}

  ${writeDialog(pageId, lang, main.includes('data-write-open data-excursion='))}

  ${scriptTags}
</body>
</html>
`;
}
