/**
 * icons.mjs — The drawings that hold the place of the photos still to take (src/data/photos-needed.mjs):
 * a line of one width over a flat shape printed a little off register. Each is the inside of a
 * 96 × 96 <svg>; its colors come from .art in assets/css/styles.css.
 */
export const ICONS = {
  /** A couple dancing. */
  dancers: '<path class="art__wash" d="M63 50C75 58 87 70 90 84C78 91 62 90 53 82C58 71 61 61 63 50Z"/><circle cx="29" cy="23" r="6"/><circle cx="62" cy="27" r="6"/><path d="M29 34C27 42 28 50 31 57L21 85M31 57L41 85"/><path d="M29 35L39 26L46 10L52 28L60 38"/><path d="M60 38L59 48C71 56 83 68 86 82C74 89 58 88 49 80C54 69 57 59 59 48"/><path d="M28 42L41 50L58 46"/>',
  /** A guitar. */
  guitar: '<g transform="rotate(32 48 48)"><path class="art__wash" d="M51 44C64 44 66 54 62 60C74 67 71 91 51 91C31 91 28 67 40 60C36 54 38 44 51 44Z"/><path d="M48 42C61 42 63 52 59 58C71 65 68 89 48 89C28 89 25 65 37 58C33 52 35 42 48 42Z"/><circle cx="48" cy="64" r="6"/><path d="M45 58V12M51 58V12M42 0h12l-2 12H44Z"/><path d="M40 78h16"/><path d="M45 22h6M45 32h6"/></g>',
  /** A wedge of cheese. */
  cheese: '<path class="art__wash" d="M13 54H90V80H13Z"/><path d="M8 50L64 22C78 26 86 37 87 50Z"/><path d="M8 50V77H87V50"/><circle cx="27" cy="63" r="5"/><circle cx="62" cy="67" r="6"/><circle cx="45" cy="60" r="3"/><path d="M57 40a6 4 0 1 0 12 0a6 4 0 1 0 -12 0"/><path d="M78 77a6 6 0 0 1 9-7"/>',
  /** A diving mask and a snorkel. */
  mask: '<path class="art__wash" d="M12 45C12 35 18 32 26 32H60C68 32 73 36 73 46C73 60 66 68 57 68C49 68 49 59 43 59C37 59 36 68 28 68C18 68 12 60 12 45Z"/><path d="M8 42C8 32 14 28 22 28H58C66 28 71 33 71 43C71 57 64 65 55 65C47 65 46 56 40 56C34 56 33 65 25 65C15 65 8 57 8 42Z"/><path d="M18 40q3-5 9-5"/><path d="M85 8V56C85 74 74 82 56 79"/><path d="M71 40H85M85 8h-7"/><circle cx="22" cy="80" r="3"/><circle cx="33" cy="88" r="2.4"/><circle cx="14" cy="90" r="2"/>',
  /** A horseshoe with its nails. */
  horseshoe: '<path class="art__wash" d="M27 88H41C31 66 30 34 51 34S71 66 61 88H75C89 62 88 16 51 16S13 62 27 88Z"/><path d="M23 84H37C27 62 26 30 47 30S67 62 57 84H71C85 58 84 12 47 12S9 58 23 84Z"/><path d="M20 62l5-2M19 48l6 0M23 34l5 3M33 24l3 5M61 24l-3 5M71 34l-5 3M75 48l-6 0M74 62l-5-2"/>',
};

/**
 * One drawing.
 * @param {string} name - Key of ICONS.
 * @returns {string} The <svg>.
 * @throws {Error} When there is no such drawing.
 */
export function iconSvg(name) {
  if (!ICONS[name]) throw new Error(`No icon ${name}`);
  return `<svg viewBox="0 0 96 96" focusable="false">${ICONS[name]}</svg>`;
}
