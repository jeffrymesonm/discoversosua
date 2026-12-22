/**
 * html.mjs — Escaping helpers for the strings the build writes into HTML.
 * Copied from popcatamarantours/tools/lib/translate.mjs (escapeHtml / escapeAttr).
 */

/**
 * Escapes text for an HTML text node.
 * @param {string} text - Raw text.
 * @returns {string} Text with &, < and > escaped.
 */
export function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/**
 * Escapes text for a double-quoted HTML attribute value.
 * @param {string} text - Raw text.
 * @returns {string} Text with &, <, > and " escaped.
 */
export function attr(text) {
  return esc(text).replace(/"/g, '&quot;');
}
