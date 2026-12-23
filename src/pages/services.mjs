/**
 * services.mjs — /health-and-services/: where to go when something is needed, in groups (emergencies,
 * doctors and pharmacies, supermarkets, money and laundry, gyms). Each card has its own anchor and, but for
 * 911, a link to Google Maps, where its hours and phone are up to date.
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { serviceListNode } from '../../tools/lib/schema.mjs';
import { pageHero, nextLinks, faqSection, postsSection, mapAction } from '../components.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { SERVICES, SERVICE_GROUPS } from '../data/services.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const groups = SERVICE_GROUPS.map((group) => {
    const entries = SERVICES.filter((s) => s.group === group);
    const cards = entries.map((s, i) => `<li class="info-card card" id="${attr(s.id)}" data-reveal style="--delay: ${(i % 2) * 80}ms">
          <h3 class="info-card__title display">${esc(t(s.name, lang))}</h3>
          <p class="info-card__text">${esc(t(s.text, lang))}</p>${s.map ? `
          ${mapAction(s.map, t(s.name, lang), lang)}` : ''}
        </li>`).join('\n        ');
    return `<section class="block container" aria-labelledby="services-${group}">
      <h2 class="block__title display" id="services-${group}" data-words>${esc(ui(`services.group.${group}`, lang))}</h2>
      <ul class="info-grid${entries.length === 4 ? ' info-grid--wide' : ''}">
        ${cards}
      </ul>
    </section>`;
  }).join('\n\n    ');
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'services', lang })}

    ${groups}

    ${postsSection('services', lang)}

    ${faqSection('services', lang)}

    ${nextLinks('services', lang, [{ page: 'tips', key: 'link.tips' }, { page: 'getting-around', key: 'link.gettingAround' }])}
  </main>`;
  return {
    title: ui('page.services.title', lang), description: ui('page.services.description', lang), main,
    jsonLd: [serviceListNode(lang)], scripts: [],
  };
}
