/**
 * tips.mjs — /tips/: practical tips in groups (before you fly, money, health, safety), each card with
 * its own anchor and, when there is one, a link to the official page. The "Useful websites" block
 * appears only once the user has sent pages to recommend (USEFUL_SITES).
 */
import { esc, attr } from '../../tools/lib/html.mjs';
import { pageHero, nextLinks, faqSection, postsSection } from '../components.mjs';
import { ui } from '../i18n/ui.mjs';
import { t } from '../text.mjs';
import { TIPS, TIP_GROUPS, USEFUL_SITES } from '../data/tips.mjs';

/**
 * @param {string} lang - Language code.
 * @returns {{title: string, description: string, main: string, jsonLd: object[], scripts: string[]}}
 */
export function render(lang) {
  const groups = TIP_GROUPS.map((group) => {
    const entries = TIPS.filter((tip) => tip.group === group);
    const tips = entries.map((tip, i) => `<li class="info-card card" id="${attr(tip.id)}" data-reveal style="--delay: ${(i % 2) * 80}ms">
          <h3 class="info-card__title display">${esc(t(tip.title, lang))}</h3>
          <p class="info-card__text">${esc(t(tip.body, lang))}</p>${tip.link ? `
          <div class="info-card__actions"><a class="btn btn--secondary" href="${attr(tip.link.url)}" rel="noopener">${esc(t(tip.link.label, lang))}</a></div>` : ''}
        </li>`).join('\n        ');
    return `<section class="block container" aria-labelledby="tips-${group}">
      <h2 class="block__title display" id="tips-${group}" data-words>${esc(ui(`tips.group.${group}`, lang))}</h2>
      <ul class="info-grid${entries.length === 4 ? ' info-grid--wide' : ''}">
        ${tips}
      </ul>
    </section>`;
  }).join('\n\n    ');
  const sites = USEFUL_SITES.length ? `

    <section class="block container" aria-labelledby="tips-sites">
      <h2 class="block__title display" id="tips-sites" data-words>${esc(ui('tips.sites', lang))}</h2>
      <ul class="info-grid">
        ${USEFUL_SITES.map((s) => `<li class="info-card card"><h3 class="info-card__title display"><a href="${attr(s.url)}" rel="noopener">${esc(t(s.name, lang))}</a></h3><p class="info-card__text">${esc(t(s.body, lang))}</p></li>`).join('\n        ')}
      </ul>
    </section>` : '';
  const main = `<main id="main" data-menu-inert>
    ${pageHero({ pageId: 'tips', lang })}

    ${groups}${sites}

    ${postsSection('tips', lang)}

    ${faqSection('tips', lang)}

    ${nextLinks('tips', lang, [{ page: 'services', key: 'link.services' }, { page: 'getting-around', key: 'link.gettingAround' }, { page: 'excursions', key: 'link.excursions' }])}
  </main>`;
  return { title: ui('page.tips.title', lang), description: ui('page.tips.description', lang), main, jsonLd: [], scripts: [] };
}
