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
const TALL = 'vertical, 600 × 800';

export const PHOTOS_NEEDED = [
  { file: 'assets/img/pages/eat.webp', icon: 'plate', size: WIDE, need: 'Un plato servido en un restaurante de Sosúa', where: 'Cabecera de Comer' },
  { file: 'assets/img/pages/live-music.webp', icon: 'guitar', size: WIDE, need: 'Un grupo o un músico tocando en un local de Sosúa', where: 'Cabecera de Música en vivo' },
  { file: 'assets/img/activities/dance-classes.webp', icon: 'dancers', size: CARD, need: 'Una clase de salsa o bachata de Salsa Bachata Cabarete', where: 'Actividades y portada' },
  { file: 'assets/img/activities/dominican-cooking.webp', icon: 'pot', size: CARD, need: 'Una clase de cocina dominicana o los platos que se cocinan en ella', where: 'Actividades y portada' },
  { file: 'assets/img/activities/laguna-dudu-playa-grande.webp', icon: 'palm', size: CARD, need: 'La Laguna Dudú o Playa Grande', where: 'Actividades y portada' },
  { file: 'assets/img/blog/sosua-cheese.webp', icon: 'cheese', size: WIDE, need: 'El queso de Sosúa: en la tienda, en la fábrica o servido', where: 'Artículo del queso de Sosúa' },
  { file: 'assets/img/blog/public-transport.webp', icon: 'guagua', size: WIDE, need: 'Una guagua recogiendo gente en Sosúa', where: 'Artículo de transporte público' },
  { file: 'assets/img/trail/2.webp', icon: 'plate', size: TALL, need: 'Cualquier escena de Sosúa en vertical: comida, música o mar (1 de 4)', where: 'Portada, las imágenes que siguen al cursor' },
  { file: 'assets/img/trail/5.webp', icon: 'cheese', size: TALL, need: 'Cualquier escena de Sosúa en vertical: comida, música o mar (2 de 4)', where: 'Portada, las imágenes que siguen al cursor' },
  { file: 'assets/img/trail/7.webp', icon: 'mask', size: TALL, need: 'Cualquier escena de Sosúa en vertical: comida, música o mar (3 de 4)', where: 'Portada, las imágenes que siguen al cursor' },
  { file: 'assets/img/trail/8.webp', icon: 'guitar', size: TALL, need: 'Cualquier escena de Sosúa en vertical: comida, música o mar (4 de 4)', where: 'Portada, las imágenes que siguen al cursor' },
];

/**
 * Looks up a photo still to take.
 * @param {string} file - Path from the site root.
 * @returns {{file: string, icon: string, size: string, need: string, where: string}|undefined} The entry, if it is on the list.
 */
export function neededPhoto(file) {
  return PHOTOS_NEEDED.find((p) => p.file === file);
}
