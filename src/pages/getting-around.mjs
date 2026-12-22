/**
 * getting-around.mjs — /getting-around/: the route planner of the coast road, a note that the center
 * is walkable, then the options in three groups: public transport, taxi and long-distance bus, and the
 * times of the buses from Sosúa. The fares are those of the planner and the buses; for the rest, no
 * prices until the user sends them (each entry's price stays null and nothing is shown for it).
 */
import { esc } from '../../tools/lib/html.mjs';
import { pageHero, nextLinks, faqSection, postsSection } from '../components.mjs';
import { routePlanner } from '../route-planner.mjs';
import { busTimes } from '../bus-times.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { TRANSPORT, TRANSPORT_GROUPS, TRANSPORT_NOTE } from '../data/transport.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const groups = TRANSPORT_GROUPS.map((group) => {
    const cards = TRANSPORT.filter((m) => m.group === group).map((m, i) => `<article class="info-card card" id="${m.id}" data-reveal style="--delay: ${i * 80}ms">
          <h3 class="info-card__title display">${esc(t(m.name, lang))}</h3>
          <p class="info-card__text">${esc(t(m.body, lang))}</p>
        </article>`).join('\n        ');
    return `<section class="block container" aria-labelledby="transport-${group}">
      <h2 class="block__title display" id="transport-${group}" data-words>${esc(ui(`transport.group.${group}`, lang))}</h2>
      <div class="info-grid">
        ${cards}
      </div>
    </section>`;
  }).join('\n\n    ');
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'getting-around', lang })}

    ${routePlanner(lang)}

    <div class="block container block--note">
      <p class="block__text">${esc(t(TRANSPORT_NOTE.body, lang))}</p>
    </div>

    ${groups}

    ${busTimes(lang)}

    ${postsSection('getting-around', lang)}

    ${faqSection('getting-around', lang)}

    ${nextLinks('getting-around', lang, [{ page: 'activities', key: 'link.activities' }, { page: 'tips', key: 'link.tips' }])}
  </main>`;
  return { title: ui('page.getting-around.title', lang), description: ui('page.getting-around.description', lang), main, jsonLd: [], scripts: ['route-planner'] };
}
