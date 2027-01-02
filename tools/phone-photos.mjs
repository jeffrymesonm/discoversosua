/**
 * phone-photos.mjs — Makes the lighter versions for phones of the heavy photos (tools/lib/phone-photo.mjs).
 * Run it after adding or changing a photo; the tests say so when one is missing. It needs ffmpeg.
 *
 * Usage: node tools/phone-photos.mjs         (only the ones missing)
 *        node tools/phone-photos.mjs --all   (all of them again)
 */
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import { ROOT } from './lib/image-size.mjs';
import { needsPhoneVersion, phoneBox, phoneFile } from './lib/phone-photo.mjs';
import { MEDIA } from '../src/data/media.mjs';

const run = promisify(execFile);
/** WebP qualities, best first: the next one is for a photo so detailed that it stays above MAX_BYTES. */
const QUALITIES = ['70', '60', '50'];
const MAX_BYTES = 100 * 1024;
/** Photos made at the same time. */
const AT_ONCE = 4;

/**
 * Makes the version for phones of one photo.
 * @param {string} file - Path of the photo from the site root.
 * @returns {Promise<void>}
 */
async function make(file) {
  const { width, height, crop } = phoneBox(file);
  const out = path.join(ROOT, phoneFile(file));
  fs.mkdirSync(path.dirname(out), { recursive: true });
  // Cut to the shape of the frame (from the middle, as object-fit: cover does), then shrink: never enlarge.
  const cut = crop ? `crop='min(iw,ih*${width}/${height})':'min(ih,iw*${height}/${width})',` : '';
  const scale = `scale='trunc(iw*min(1,max(${width}/iw,${height}/ih))+0.5)':'trunc(ih*min(1,max(${width}/iw,${height}/ih))+0.5)':flags=lanczos`;
  for (const quality of QUALITIES) {
    await run('ffmpeg', ['-v', 'error', '-y', '-i', path.join(ROOT, file), '-vf', cut + scale, '-c:v', 'libwebp', '-quality', quality, '-compression_level', '6', '-preset', 'photo', '-map_metadata', '-1', out]);
    if (fs.statSync(out).size <= MAX_BYTES) break;
  }
  const kb = (f) => Math.round(fs.statSync(path.join(ROOT, f)).size / 1024);
  console.log(`${phoneFile(file)}: ${kb(file)} KB -> ${kb(phoneFile(file))} KB`);
}

const all = process.argv.includes('--all');
const pending = MEDIA.map((m) => m.file).filter((f) => needsPhoneVersion(f) && (all || !fs.existsSync(path.join(ROOT, phoneFile(f)))));
while (pending.length) await Promise.all(pending.splice(0, AT_ONCE).map(make));
