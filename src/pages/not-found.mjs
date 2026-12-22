/**
 * not-found.mjs — 404.html, which GitHub Pages serves for any unknown URL at any folder depth, so
 * a <base> makes every link and asset start from the site root (which is not "/" on the GitHub
 * Pages address). English, with a way into the Spanish site; not indexed.
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { BRAND, basePath } from '../site.mjs';
import { ui } from '../i18n/ui.mjs';

/**
 * @returns {string} The whole document.
 */
export function renderNotFound() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <base href="${attr(basePath())}">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(ui('notFound.title', 'en'))}</title>
  <meta name="robots" content="noindex, follow">
  <meta name="theme-color" content="#f5f0e8">
  <link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
  <main id="main" class="not-found container">
    <p class="not-found__brand display">${esc(BRAND)}</p>
    <h1 class="not-found__title display">${esc(ui('notFound.h1', 'en'))}</h1>
    <p class="not-found__text">${esc(ui('notFound.text', 'en'))}</p>
    <p class="not-found__text" lang="es">${esc(ui('notFound.text', 'es'))}</p>
    <ul class="next__links">
      <li><a class="btn btn--primary" href="./">${esc(ui('nav.home', 'en'))}</a></li>
      <li><a class="btn btn--secondary" href="es/" hreflang="es" lang="es">${esc(ui('nav.home', 'es'))}</a></li>
    </ul>
  </main>
</body>
</html>
`;
}
