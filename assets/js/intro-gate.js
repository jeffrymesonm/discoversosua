/**
 * intro-gate.js — Loaded in the <head> of the home page only, before first paint. Decides whether
 * the opening (the mask window, assets/js/preloader.js) plays, adapted from the construction
 * template's head script.
 *
 * It plays on the first home-page view of the browser session, unless the visitor asked for
 * reduced motion or arrived through a link to a section (#guide). Then <html> gets .is-preloading
 * (the page waits behind the turquoise screen, scroll locked, at the top) and
 * window.siteReleasePage() is defined: preloader.js calls it when the window has landed. A 7 s
 * timer releases the page anyway if that never happens. Without JavaScript nothing of this runs
 * and the page shows at once.
 */
(function (root) {
  'use strict';

  var STORAGE_KEY = 'ds-intro-seen';

  /**
   * Whether the opening should play.
   * @param {{isHome: boolean, hash: string, reducedMotion: boolean, seen: boolean}} visit
   * @returns {boolean} True only for a first home-page view, without a section link or reduced motion.
   */
  function shouldPlay(visit) {
    return Boolean(visit.isHome && !visit.hash && !visit.reducedMotion && !visit.seen);
  }

  window.DSIntro = { shouldPlay: shouldPlay };

  var seen = false;
  try {
    seen = window.sessionStorage.getItem(STORAGE_KEY) === '1';
  } catch (error) {
    seen = false;
  }
  var reducedMotion = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var hash = window.location.hash && window.location.hash.length > 1 ? window.location.hash : '';
  if (!shouldPlay({ isHome: true, hash: hash, reducedMotion: reducedMotion, seen: seen })) return;

  try {
    window.sessionStorage.setItem(STORAGE_KEY, '1');
  } catch (error) {
    // Private mode without storage: the opening may play again on the next home view.
  }
  root.classList.add('is-preloading');
  var canRestore = typeof history !== 'undefined' && 'scrollRestoration' in history;
  // Reloads start at the top (for the opening); in-page Back/Forward keep their positions.
  if (canRestore) history.scrollRestoration = 'manual';

  /**
   * Shows the page: unlocks scrolling, makes the content focusable again and, the first time,
   * fires "site:loaded" (the hero copy waits for it). Safe to call more than once.
   * @returns {void}
   */
  window.siteReleasePage = function () {
    window.clearTimeout(window.siteReleaseTimer);
    var firstRelease = !root.classList.contains('is-loaded');
    root.classList.add('is-loaded', 'preloader-done');
    root.classList.remove('is-preloading');
    var locked = document.querySelectorAll('[data-intro-inert]');
    for (var i = 0; i < locked.length; i += 1) {
      locked[i].removeAttribute('inert');
      locked[i].removeAttribute('data-intro-inert');
    }
    if (canRestore) history.scrollRestoration = 'auto';
    if (firstRelease) window.dispatchEvent(new CustomEvent('site:loaded'));
  };
  window.siteReleaseTimer = window.setTimeout(window.siteReleasePage, 7000);
})(document.documentElement);
