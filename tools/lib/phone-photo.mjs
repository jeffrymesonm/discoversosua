/**
 * phone-photo.mjs — Which photos have a lighter version for phones, where it is and how big.
 *
 * A phone shows a photo of the site about 330 CSS pixels wide, so the whole file (up to 1920 px) is mostly
 * wasted there and delays the page. Every heavy photo of MEDIA has a copy under assets/img/phone/,
 * with the same path, made by tools/phone-photos.mjs; img() (src/components.mjs) offers it to screens
 * up to PHONE_MEDIA. The copies are the same picture: only those of the opening and the hero, which a
 * phone shows in a 4:5 frame and nowhere else, are cut to that frame.
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, imageSize } from './image-size.mjs';

/** Screens that get the version for phones. */
export const PHONE_MEDIA = '(max-width: 480px)';

const FOLDER = 'assets/img/';
/** Lighter photos than this are sent whole to every screen. */
const HEAVY_BYTES = 50 * 1024;
/** Images that img() never shows: the logo. */
const NOT_PHOTOS = [`${FOLDER}logo.webp`];

/**
 * Where the version for phones of a photo is, whether it has one or not.
 * @param {string} file - Path from the site root, e.g. "assets/img/pages/eat.webp".
 * @returns {string} E.g. "assets/img/phone/pages/eat.webp".
 */
export function phoneFile(file) {
  return file.replace(FOLDER, `${FOLDER}phone/`);
}

/**
 * The size the version for phones has to cover: about twice the frame that shows it on a phone.
 * @param {string} file - Path of the photo from the site root.
 * @returns {{width: number, height: number, crop: boolean}} Pixels; crop: cut to this shape.
 */
export function phoneBox(file) {
  if (file === `${FOLDER}hero-poster.webp` || file.startsWith(`${FOLDER}intro/`)) return { width: 720, height: 900, crop: true };
  if (file.startsWith(`${FOLDER}trail/`)) return { width: 360, height: 480, crop: false };
  return { width: 720, height: 540, crop: false };
}

/**
 * Whether a photo is heavy enough, and bigger than a phone needs, to have a version for phones.
 * @param {string} file - Path from the site root.
 * @returns {boolean} True when the build expects phoneFile(file) to exist.
 */
export function needsPhoneVersion(file) {
  if (!file.startsWith(FOLDER) || !file.endsWith('.webp') || NOT_PHOTOS.includes(file)) return false;
  if (fs.statSync(path.join(ROOT, file)).size <= HEAVY_BYTES) return false;
  const box = phoneBox(file);
  const { width, height } = imageSize(file);
  return box.crop || Math.max(box.width / width, box.height / height) < 1;
}
