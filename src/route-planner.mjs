/**
 * route-planner.mjs — The route planner of /getting-around/: choose where you are and where you are
 * going, and see what runs between them, where to catch it, what it costs and what it passes. The
 * choice needs JavaScript (assets/js/route-planner.js fills the empty slots); the full fare list of
 * each line, under it, does not.
 */
import { esc, attr } from '../tools/lib/html.mjs';
import { FIRST, LINES, STOPS } from './data/routes.mjs';
import { formatDop, formatTime, listPhrase, longDate } from './format.mjs';
import { ui } from './i18n/ui.mjs';
import { t } from './text.mjs';

/** The name of a stop. */
const stopName = (id, lang) => t(STOPS.find((s) => s.id === id).name, lang);

/** Whether a line charges more at night, from `nightFrom` on. */
const hasNight = (line) => Boolean(line.nightFrom);

/**
 * The rows of a line's fare list, written out.
 * @param {object} line - Line.
 * @param {string} lang - Language code.
 * @returns {Array<{ride: string, day: string, night?: string}>} One per row, then the minimum fare.
 */
export function fareRows(line, lang) {
  const nameHere = (id) => (line.names?.[id] ? t(line.names[id], lang) : stopName(id, lang));
  const places = (f) => listPhrase([...(f.to || []).map(nameHere), ...(f.also || [])], lang);
  return [
    ...line.fares.map((f) => ({ ...f, ride: f.ride || `${stopName(f.from, lang)} – ${places(f)}` })),
    ...(line.minimum ? [{ ...line.minimum, ride: ui('route.minimum', lang) }] : []),
  ].map(({ ride, day, night }) => ({ ride, day: formatDop(day), ...(night && { night: formatDop(night) }) }));
}

/**
 * From when a line's fares are, in a sentence.
 * @param {object} line - Line.
 * @param {string} lang - Language code.
 * @returns {string} The sentence.
 */
export function fareDates(line, lang) {
  return Object.entries(line.days || {}).reduce((text, [key, iso]) => text.replace(`{${key}}`, longDate(iso, lang)), t(line.dated, lang));
}

/** One of the two lists of places. */
function stopSelect(end, lang) {
  const options = STOPS.map((s) => `<option value="${attr(s.id)}"${s.id === FIRST[end] ? ' selected' : ''}>${esc(t(s.name, lang))}</option>`).join('');
  return `<div class="route__field">
            <label class="route__label" for="route-${end}">${esc(ui(`route.${end}`, lang))}</label>
            <span class="route__select"><select id="route-${end}" data-route-${end} autocomplete="off">${options}</select><svg aria-hidden="true" focusable="false"><use href="#icon-chevron"></use></svg></span>
          </div>`;
}

/** The head of a fare table. */
function tableHead(line, first, lang) {
  const columns = hasNight(line) ? [ui('route.day', lang), ui('route.night', lang).replace('{time}', formatTime(line.nightFrom))] : [ui('route.fare', lang)];
  return `<thead><tr>${[ui(first, lang), ...columns].map((text) => `<th scope="col">${esc(text)}</th>`).join('')}</tr></thead>`;
}

/** The empty fare of a line, for one seat and for the front ones: day and night, or a single amount. */
function fareSlots(line, lang) {
  if (!hasNight(line)) {
    const amount = (slot, label) => `<p class="trip__price"><strong data-slot="${slot}"></strong> <span>${esc(label)}</span></p>`;
    return `<div data-slot="fare">${amount('day', t(line.priced, lang))}${line.frontSeats ? amount('day-front', ui('route.bothFront', lang)) : ''}</div>`;
  }
  const row = (label, slot) => `<tr><th scope="row">${esc(ui(label, lang))}</th><td class="display" data-slot="day${slot}"></td><td class="display" data-slot="night${slot}"></td></tr>`;
  return `<table class="price-table way__prices" data-slot="fare">
                <caption>${esc(ui('route.currency', lang))}</caption>
                ${tableHead(line, 'route.seats', lang)}
                <tbody>
                  ${row('route.oneSeat', '')}
                  ${line.frontSeats ? row('route.frontSeats', '-front') : ''}
                </tbody>
              </table>`;
}

/** The block of one line. */
function way(line, lang) {
  const ends = [line.stops[0], line.stops[line.stops.length - 1]];
  const whole = line.fares.find((f) => (f.to || []).some((id) => ends.includes(id) && ends.includes(f.from)));
  const unlisted = ui('route.unlisted', lang).replace('{start}', stopName(ends[0], lang)).replace('{end}', stopName(ends[1], lang)).replace('{whole}', formatDop(whole.day));
  return `<li class="way" data-way="${attr(line.id)}">
              <h3 class="way__name display">${esc(t(line.name, lang))}</h3>
              <p><strong>${esc(ui('route.where', lang))}</strong> <span data-slot="board"></span> <a class="way__map" data-slot="map" rel="noopener" hidden>${esc(ui('route.map', lang))}</a></p>
              <p hidden><strong>${esc(ui('route.dropped', lang))}</strong> <span data-slot="drop"></span></p>
              ${line.days?.to ? `<p class="way__ended" data-valid-to="${line.days.to}" hidden>${esc(ui('route.ended', lang))}</p>` : ''}
              ${fareSlots(line, lang)}
              <p data-slot="unlisted" hidden>${esc(unlisted)}</p>
              <p>${esc(t(line.about, lang))}</p>
              <p class="source-note">${esc(fareDates(line, lang))}</p>
            </li>`;
}

/** The full fare list of a line, folded. */
function fareList(line, lang) {
  const rows = fareRows(line, lang).map((r) => `<tr><th scope="row">${esc(r.ride)}</th><td>${r.day}</td>${r.night ? `<td>${r.night}</td>` : ''}</tr>`).join('\n            ');
  return `<details class="route-list">
        <summary>${esc(ui('route.list', lang).replace('{line}', t(line.name, lang)))}</summary>
        <div class="table-wrap">
          <table class="price-table">
            <caption>${esc(ui('route.currency', lang))}. ${esc(fareDates(line, lang))}</caption>
            ${tableHead(line, 'route.ride', lang)}
            <tbody>
            ${rows}
            </tbody>
          </table>
        </div>
      </details>`;
}

/**
 * The planner section.
 * @param {string} lang - Language code.
 * @returns {string} Markup.
 */
export function routePlanner(lang) {
  const say = (key) => esc(ui(`route.${key}`, lang));
  const data = {
    stops: STOPS.map((s) => ({ id: s.id, name: t(s.name, lang) })),
    lines: LINES.map((l) => ({
      id: l.id,
      name: t(l.name, lang),
      stops: l.stops,
      board: Object.fromEntries(Object.entries(l.board).map(([id, b]) => [id, { text: t(b.text, lang), map: b.map }])),
      drop: l.drop && Object.fromEntries(Object.entries(l.drop).map(([id, text]) => [id, t(text, lang)])),
      fares: l.fares.filter((f) => f.to).map(({ from, to, day, night }) => ({ from, to, day, night })),
      minimum: l.minimum,
      frontSeats: l.frontSeats,
      priced: l.priced && t(l.priced, lang),
    })),
  };
  return `<section class="block container" id="route" aria-labelledby="route-title">
      <h2 class="block__title display" id="route-title" data-words>${say('title')}</h2>
      <p class="block__text">${say('text')}</p>
      <div class="route card" data-route="${attr(JSON.stringify(data))}" data-board="${attr(ui('route.board', lang))}" data-status="${attr(ui('route.status', lang))}" hidden>
        <div class="route__form" role="group" aria-labelledby="route-title">
          ${stopSelect('from', lang)}
          <button class="btn btn--secondary route__swap" type="button" aria-label="${attr(ui('route.swap', lang))}" data-route-swap><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 4v16m0 0-4-4m4 4 4-4M16 20V4m0 0-4 4m4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
          ${stopSelect('to', lang)}
        </div>
        <p class="sr-only" role="status" data-slot="status"></p>
        <div class="route__result">
          <ul class="ways">
            ${LINES.map((line) => way(line, lang)).join('\n            ')}
          </ul>
          <ol class="ride">
            <li class="ride__stop"><h3 class="ride__name display" data-slot="from"></h3></li>
            <li class="ride__way" data-slot="way">
              <p class="ride__label">${say('passes')}</p>
              <ul class="ride__passes" data-slot="passes"></ul>
            </li>
            <li class="ride__stop">
              <h3 class="ride__name display" data-slot="to"></h3>
              <p>${say('getOff')}</p>
            </li>
          </ol>
        </div>
      </div>
      <div class="route-lists">
        ${LINES.map((line) => fareList(line, lang)).join('\n        ')}
      </div>
    </section>`;
}
