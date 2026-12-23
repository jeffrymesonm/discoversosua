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
  /** A fried fish on a plate. */
  plate: '<ellipse class="art__wash" cx="51" cy="56" rx="40" ry="26"/><ellipse cx="48" cy="53" rx="41" ry="26"/><path d="M20 53C28 39 50 38 61 52L75 42Q71 53 75 64L61 54C50 68 28 67 20 53Z"/><path d="M29 50v.1"/><path d="M37 44q5 9 0 18M46 46q4 7 0 14"/><path d="M34 18q-5-5 0-10M48 18q-5-5 0-10M62 18q-5-5 0-10"/>',
  /** A pot on the fire. */
  pot: '<path class="art__wash" d="M20 46H82V64C82 78 70 83 51 83C32 83 20 78 20 64Z"/><path d="M16 43H78V60C78 74 66 79 47 79C28 79 16 74 16 60Z"/><path d="M10 43H84"/><path d="M16 52H8M78 52H88"/><path d="M58 43L74 16"/><path d="M32 33q-6-6 0-12t0-12M47 33q-6-6 0-12t0-12"/><path d="M34 90q4-6 0-6M48 91v-6M62 90q-4-6 0-6"/>',
  /** A palm tree by the water. */
  palm: '<path class="art__wash" d="M10 80C22 68 50 68 62 80Z"/><path d="M34 77C35 58 42 44 53 33M41 77C41 60 47 46 56 35"/><path d="M54 33C46 20 32 20 24 30C34 27 45 28 54 33ZM54 33C52 18 40 9 28 11C38 15 47 22 54 33ZM54 33C58 17 72 11 83 17C72 19 61 23 54 33ZM54 33C67 26 82 32 86 45C76 37 65 33 54 33ZM54 33C64 38 69 50 66 61C63 50 59 41 54 33Z"/><path d="M8 78C22 70 46 70 60 78"/><path d="M6 88q8-6 16 0t16 0t16 0t16 0t16 0"/>',
  /** A minibus. */
  guagua: '<path class="art__wash" d="M12 70V38C12 32 16 28 22 28H68C78 28 86 40 90 54V70Z"/><path d="M8 66V34C8 28 12 24 18 24H64C74 24 82 36 87 50V66H8Z"/><path d="M16 33H30V46H16ZM37 33H51V46H37ZM58 33H65C70 34 75 40 77 46H58Z"/><path d="M8 55H56V66"/><path d="M20 24V16H48V24"/><circle class="art__fill" cx="25" cy="68" r="8"/><circle class="art__fill" cx="68" cy="68" r="8"/><path d="M4 82H92"/>',
  /** A wedge of cheese. */
  cheese: '<path class="art__wash" d="M13 54H90V80H13Z"/><path d="M8 50L64 22C78 26 86 37 87 50Z"/><path d="M8 50V77H87V50"/><circle cx="27" cy="63" r="5"/><circle cx="62" cy="67" r="6"/><circle cx="45" cy="60" r="3"/><path d="M57 40a6 4 0 1 0 12 0a6 4 0 1 0 -12 0"/><path d="M78 77a6 6 0 0 1 9-7"/>',
  /** A diving mask and a snorkel. */
  mask: '<path class="art__wash" d="M12 45C12 35 18 32 26 32H60C68 32 73 36 73 46C73 60 66 68 57 68C49 68 49 59 43 59C37 59 36 68 28 68C18 68 12 60 12 45Z"/><path d="M8 42C8 32 14 28 22 28H58C66 28 71 33 71 43C71 57 64 65 55 65C47 65 46 56 40 56C34 56 33 65 25 65C15 65 8 57 8 42Z"/><path d="M18 40q3-5 9-5"/><path d="M85 8V56C85 74 74 82 56 79"/><path d="M71 40H85M85 8h-7"/><circle cx="22" cy="80" r="3"/><circle cx="33" cy="88" r="2.4"/><circle cx="14" cy="90" r="2"/>',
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
