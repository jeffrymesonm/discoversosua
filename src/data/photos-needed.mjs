/**
 * photos-needed.mjs — The photos the site still needs. The site shows no photo of another place as if
 * it were Sosúa (the owner's rule, December 2026), so until there is a real one, a drawing holds
 * its place (src/icons.mjs). The build also writes this list to docs/photos-needed.md.
 *
 * When a photo arrives: save it as WebP under the name in `file`, take it off this list and add it to
 * src/data/media.mjs, saying what it shows. The pages then show it by themselves.
 * `need`, `where` and `size` are for the owner, so they are in Spanish: what to photograph, where the site
 * shows it, and its shape and size in pixels.
 */
const WIDE = 'horizontal, 1600 × 900';
const CARD = 'horizontal, 1200 × 900';

export const PHOTOS_NEEDED = [
  { file: 'assets/img/pages/live-music.webp', icon: 'guitar', size: WIDE, need: 'Un grupo o un músico tocando en un local de Sosúa', where: 'Cabecera de Música en vivo' },
  { file: 'assets/img/activities/scuba-diving.webp', icon: 'mask', size: CARD, need: 'Buzos de Superior Dive bajo el agua, o su barco en la bahía', where: 'Actividades y portada' },
  { file: 'assets/img/activities/dance-classes.webp', icon: 'dancers', size: CARD, need: 'Una clase de salsa o bachata de Salsa Bachata Cabarete', where: 'Actividades y portada' },
  { file: 'assets/img/activities/laguna-sov.webp', icon: 'mask', size: CARD, need: 'Las piscinas o los toboganes de Laguna SOV', where: 'Actividades y portada' },
  { file: 'assets/img/activities/horse-ranch.webp', icon: 'horseshoe', size: CARD, need: 'Un paseo de Rancho El Contento por la playa o el río (con permiso del rancho)', where: 'Actividades y portada' },
  { file: 'assets/img/blog/horse-ranch.webp', icon: 'horseshoe', size: WIDE, need: 'Los caballos o el grupo de Rancho El Contento (con permiso del rancho)', where: 'Artículo de Rancho El Contento' },
  { file: 'assets/img/blog/rainy-days.webp', icon: 'guitar', size: WIDE, need: 'Sosúa bajo la lluvia, o gente a cubierto en un bar o un café', where: 'Artículo de los días de lluvia' },
  { file: 'assets/img/blog/sosua-cheese.webp', icon: 'cheese', size: WIDE, need: 'El queso de Sosúa: en la tienda, en la fábrica o servido', where: 'Artículo del queso de Sosúa' },
];

/**
 * Looks up a photo still to take.
 * @param {string} file - Path from the site root.
 * @returns {{file: string, icon: string, size: string, need: string, where: string}|undefined} The entry, if it is on the list.
 */
export function neededPhoto(file) {
  return PHOTOS_NEEDED.find((p) => p.file === file);
}
