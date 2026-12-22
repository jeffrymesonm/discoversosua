/**
 * image-size.mjs — Reads the width and height of the site's WebP images, so every <img> gets
 * width/height attributes (no layout shift) without a dependency.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Repository root. */
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const cache = new Map();

/**
 * Width and height of a WebP file (lossy VP8, lossless VP8L or extended VP8X).
 * @param {string} file - Path from the repository root, e.g. "assets/img/hero-poster.webp".
 * @returns {{width: number, height: number}} Dimensions in pixels.
 * @throws {Error} When the file is not a WebP image this function understands.
 */
export function imageSize(file) {
  if (cache.has(file)) return cache.get(file);
  const b = fs.readFileSync(path.join(ROOT, file));
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') throw new Error(`Not a WebP image: ${file}`);
  const chunk = b.toString('ascii', 12, 16);
  let size;
  if (chunk === 'VP8 ') size = { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
  else if (chunk === 'VP8L') {
    const bits = b.readUInt32LE(21);
    size = { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  } else if (chunk === 'VP8X') size = { width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
  else throw new Error(`Unknown WebP chunk ${chunk} in ${file}`);
  cache.set(file, size);
  return size;
}
