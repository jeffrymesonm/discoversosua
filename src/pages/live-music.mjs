/**
 * live-music.mjs — /live-music/: the days with live music and who plays where (other days have no
 * fixed night in the guide and are not shown), where those nights come from, and what each place is.
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { venueListNode } from '../../tools/lib/schema.mjs';
import { pageHero, nextLinks, dayList, faqSection } from '../components.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { VENUES, NIGHTS, DAY_NAMES, musicDays } from '../data/music.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const nights = musicDays().map(({ day, venues }, i) => `<li class="night card" data-reveal style="--delay: ${i * 80}ms">
          <p class="night__day display">${esc(DAY_NAMES[lang][day])}</p>
          <ul class="night__venues">
            ${venues.map((v) => `<li><a class="night__venue" href="#${attr(v.id)}">${esc(v.name)}</a></li>`).join('\n            ')}
          </ul>
        </li>`).join('\n        ');
  const places = VENUES.map((v, i) => {
    const when = dayList(NIGHTS.filter((n) => n.venue === v.id).map((n) => n.day), lang);
    return `<article class="info-card card" id="${attr(v.id)}" data-reveal style="--delay: ${(i % 3) * 80}ms">
          <h3 class="info-card__title display">${esc(v.name)}</h3>
          <p class="info-card__meta">${esc(when)}</p>
          <p class="info-card__text">${esc(t(v.description, lang))}</p>
        </article>`;
  }).join('\n        ');
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'live-music', lang })}

    <section class="block container" aria-labelledby="music-week">
      <h2 class="block__title display" id="music-week" data-words>${esc(ui('music.weekTitle', lang))}</h2>
      <ol class="nights">
        ${nights}
      </ol>
      <p class="source-note">${esc(ui('music.note', lang))}</p>
    </section>

    <section class="block container" aria-labelledby="music-places">
      <h2 class="block__title display" id="music-places" data-words>${esc(ui('music.venuesTitle', lang))}</h2>
      <div class="info-grid">
        ${places}
      </div>
    </section>

    ${faqSection('live-music', lang)}

    ${nextLinks('live-music', lang, [{ page: 'getting-around', key: 'link.gettingAround' }, { page: 'eat', key: 'link.eat' }])}
  </main>`;
  return { title: ui('page.live-music.title', lang), description: ui('page.live-music.description', lang), main, jsonLd: [venueListNode(lang)], scripts: [] };
}
