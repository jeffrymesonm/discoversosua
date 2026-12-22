/**
 * route-planner.js — "Where are you, where are you going": what runs between two places of the coast
 * road, where to catch it and what it costs.
 *
 * The planner ([data-route]) carries the stops and the lines (written by the build in the page's
 * language) and is hidden until this script runs; the fare lists under it do not need JavaScript.
 * Each line has its own block ([data-way]), shown when it serves both places. Choosing the same place
 * at both ends swaps them, so there is always a ride to show. After the last day of a line's fares
 * (data-valid-to, in Sosúa's time) a note says they have ended.
 */
(function () {
  'use strict';

  /**
   * The fare of a line between two stops. When its sheet does not have the ride, the ones it has can
   * still leave a single possible fare: no less than any shorter ride inside it (or the minimum), no
   * more than any longer ride around it.
   * @param {{stops: string[], fares: object[], minimum?: object}} line - Line.
   * @param {string} from - Stop id.
   * @param {string} to - Stop id.
   * @param {'day'|'night'} time - Which fare.
   * @returns {number|null} Pesos per person, or null when it cannot be known.
   */
  function fareOf(line, from, to, time) {
    var start = Math.min(line.stops.indexOf(from), line.stops.indexOf(to));
    var end = Math.max(line.stops.indexOf(from), line.stops.indexOf(to));
    var low = line.minimum ? line.minimum[time] : 0;
    var high = Infinity;
    var exact = null;
    line.fares.forEach(function (row) {
      (row.to || []).forEach(function (id) {
        var a = Math.min(line.stops.indexOf(row.from), line.stops.indexOf(id));
        var b = Math.max(line.stops.indexOf(row.from), line.stops.indexOf(id));
        if (a === start && b === end) exact = row[time];
        if (a >= start && b <= end) low = Math.max(low, row[time]);
        if (a <= start && b >= end) high = Math.min(high, row[time]);
      });
    });
    if (exact !== null) return exact;
    return low === high ? low : null;
  }

  /**
   * Works out a ride.
   * @param {{stops: Array<{id: string}>, lines: object[]}} route - Stops of the road, in order, and lines.
   * @param {string} from - Stop id.
   * @param {string} to - Stop id, another one.
   * @returns {{passes: string[], ways: Array<{line: string, toward: string, fare: object|null}>}} The
   *   stops in between, in the order they are passed, and the lines that serve both ends: the end of
   *   its route each one goes toward and the fare of one seat (null when it is not known).
   */
  function plan(route, from, to) {
    var ids = route.stops.map(function (s) { return s.id; });
    var forward = ids.indexOf(from) < ids.indexOf(to);
    var passes = ids.slice(Math.min(ids.indexOf(from), ids.indexOf(to)) + 1, Math.max(ids.indexOf(from), ids.indexOf(to)));
    var ways = route.lines.filter(function (line) {
      return line.stops.indexOf(from) >= 0 && line.stops.indexOf(to) >= 0;
    }).map(function (line) {
      var fare = {};
      var known = (line.fares[0].night ? ['day', 'night'] : ['day']).every(function (time) {
        fare[time] = fareOf(line, from, to, time);
        return fare[time] !== null;
      });
      return { line: line.id, toward: line.stops[forward ? line.stops.length - 1 : 0], fare: known ? fare : null };
    });
    return { passes: forward ? passes : passes.reverse(), ways: ways };
  }

  /**
   * Whether the last day of some fares is over in Sosúa (UTC−4 all year).
   * @param {string} lastDay - YYYY-MM-DD.
   * @param {Date} now - A moment.
   * @returns {boolean} True from the first minute of the next day.
   */
  function hasEnded(lastDay, now) {
    return now.getTime() >= Date.parse(lastDay + 'T00:00:00-04:00') + 24 * 60 * 60 * 1000;
  }

  window.DSRoute = { plan: plan, hasEnded: hasEnded };

  var root = document.querySelector('[data-route]');
  if (!root) return;

  var route = JSON.parse(root.getAttribute('data-route'));
  var fromSelect = root.querySelector('[data-route-from]');
  var toSelect = root.querySelector('[data-route-to]');
  var chosen = { from: fromSelect.value, to: toSelect.value };

  /** The element of one slot, in the planner or in the block of a line. */
  function slot(parent, name) {
    return parent.querySelector('[data-slot="' + name + '"]');
  }

  /** The name of a stop. */
  function nameOf(id) {
    return route.stops.filter(function (s) { return s.id === id; })[0].name;
  }

  /** An amount in pesos. */
  function pesos(amount) {
    return 'RD$' + amount;
  }

  /**
   * Fills the block of a line and shows it, or hides it when the line does not serve the ride.
   * @param {object} line - Line.
   * @param {object|undefined} way - What plan() says of it.
   * @returns {string} The line and its fare in a few words, for screen readers.
   */
  function renderWay(line, way) {
    var block = root.querySelector('[data-way="' + line.id + '"]');
    block.hidden = !way;
    if (!way) return '';

    var board = line.board[chosen.from] || {};
    slot(block, 'board').textContent = (board.text || root.getAttribute('data-board')).replace('{end}', nameOf(way.toward));
    slot(block, 'map').hidden = !board.map;
    if (board.map) slot(block, 'map').href = board.map;

    var drop = line.drop && line.drop[chosen.to];
    slot(block, 'drop').textContent = drop || '';
    slot(block, 'drop').parentNode.hidden = !drop;

    slot(block, 'fare').hidden = !way.fare;
    slot(block, 'unlisted').hidden = Boolean(way.fare);
    if (!way.fare) return line.name + '. ' + slot(block, 'unlisted').textContent;
    Object.keys(way.fare).forEach(function (time) {
      slot(block, time).textContent = pesos(way.fare[time]);
      if (line.frontSeats) slot(block, time + '-front').textContent = pesos(way.fare[time] * line.frontSeats);
    });
    return line.name + ': ' + (way.fare.night
      ? root.getAttribute('data-status').replace('{day}', pesos(way.fare.day)).replace('{night}', pesos(way.fare.night))
      : pesos(way.fare.day) + ' ' + line.priced) + '.';
  }

  /**
   * Writes the ride between the two chosen places.
   * @param {boolean} announce - Whether to tell screen readers (not on the first one).
   * @returns {void}
   */
  function render(announce) {
    var ride = plan(route, chosen.from, chosen.to);
    var said = route.lines.map(function (line) {
      return renderWay(line, ride.ways.filter(function (w) { return w.line === line.id; })[0]);
    }).filter(Boolean);

    slot(root, 'from').textContent = nameOf(chosen.from);
    slot(root, 'to').textContent = nameOf(chosen.to);
    var passes = slot(root, 'passes');
    passes.textContent = '';
    ride.passes.forEach(function (id) {
      var item = document.createElement('li');
      item.textContent = nameOf(id);
      passes.appendChild(item);
    });
    slot(root, 'way').hidden = !ride.passes.length;

    if (announce) slot(root, 'status').textContent = nameOf(chosen.from) + ' – ' + nameOf(chosen.to) + '. ' + said.join(' ');
  }

  /**
   * Applies a choice.
   * @param {string} from - Stop id.
   * @param {string} to - Stop id.
   * @returns {void}
   */
  function choose(from, to) {
    chosen = { from: from, to: to };
    fromSelect.value = from;
    toSelect.value = to;
    render(true);
  }

  fromSelect.addEventListener('change', function () {
    choose(fromSelect.value, fromSelect.value === chosen.to ? chosen.from : chosen.to);
  });
  toSelect.addEventListener('change', function () {
    choose(toSelect.value === chosen.from ? chosen.to : chosen.from, toSelect.value);
  });
  root.querySelector('[data-route-swap]').addEventListener('click', function () {
    choose(chosen.to, chosen.from);
  });

  Array.prototype.forEach.call(root.querySelectorAll('[data-valid-to]'), function (note) {
    note.hidden = !hasEnded(note.getAttribute('data-valid-to'), new Date());
  });
  render(false);
  root.hidden = false;
})();
