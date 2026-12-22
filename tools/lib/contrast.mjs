/**
 * contrast.mjs — WCAG 2.x contrast ratio between two colors, used by the tests to keep the palette AA.
 */

/**
 * Relative luminance of a #rrggbb color.
 * @param {string} hex - Color such as "#0b6b74".
 * @returns {number} Luminance between 0 and 1.
 */
function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Contrast ratio between two colors.
 * @param {string} hexA - First color, #rrggbb.
 * @param {string} hexB - Second color, #rrggbb.
 * @returns {number} Ratio from 1 to 21.
 */
export function contrastRatio(hexA, hexB) {
  const [light, dark] = [luminance(hexA), luminance(hexB)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

/**
 * The solid color a semi-transparent color shows over a background.
 * @param {string} fgHex - Foreground color, #rrggbb.
 * @param {number} alpha - Foreground opacity, 0–1.
 * @param {string} bgHex - Background color, #rrggbb.
 * @returns {string} The blended color, #rrggbb.
 */
export function blend(fgHex, alpha, bgHex) {
  const channel = (hex, i) => parseInt(hex.slice(i, i + 2), 16);
  return '#' + [1, 3, 5].map((i) => Math.round(alpha * channel(fgHex, i) + (1 - alpha) * channel(bgHex, i)).toString(16).padStart(2, '0')).join('');
}
