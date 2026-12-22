/**
 * assets.mjs — Cache-busting: local stylesheets and scripts are linked with ?v=<content hash>, so a
 * visitor's browser fetches a file again exactly when it changed. CRLF is read as LF, so every
 * checkout of the repository writes the same versions.
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Version of one file: the first 10 hex digits of the SHA-256 of its text with LF line endings.
 * @param {string} absPath - Absolute path.
 * @returns {string} The version.
 */
export function assetVersion(absPath) {
  return textVersion(fs.readFileSync(absPath, 'utf8'));
}

/**
 * Version of a text: the first 10 hex digits of its SHA-256 with LF line endings.
 * @param {string} text - File contents.
 * @returns {string} The version.
 */
export function textVersion(text) {
  return createHash('sha256').update(text.replace(/\r\n/g, '\n')).digest('hex').slice(0, 10);
}

/**
 * Adds ?v=<version> to every local .css and .js href/src of a page.
 * @param {string} html - The page.
 * @param {string} root - Repository root (where the assets are).
 * @param {string} pageFile - The page's path from the site root, to resolve relative URLs.
 * @param {(relPath: string) => string} [versionOf] - Version of a repo-relative file (tests may pass one).
 * @returns {string} The page with versioned URLs.
 */
export function versionAssets(html, root, pageFile, versionOf = (rel) => assetVersion(path.join(root, rel))) {
  return html.replace(/\b(href|src)="([^"?#]+\.(?:css|js))"/g, (match, name, url) => {
    if (/^(https?:)?\/\//i.test(url)) return match;
    const rel = url.startsWith('/') ? url.slice(1) : path.posix.normalize(path.posix.join(path.posix.dirname(pageFile), url));
    return `${name}="${url}?v=${versionOf(rel)}"`;
  });
}
