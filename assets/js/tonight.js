/**
 * tonight.js — The floating card of the home page says where there is live music tonight.
 *
 * The card [data-tonight] carries the week's nights (data-nights, [{day, where}], 0 = Sunday), the
 * short day names (data-day-names) and the word for today (data-today-label), all written by the build in
 * the page's language. Its text ([data-tonight-text]) starts as the week summary, which stays if
 * JavaScript never runs. On a day without a night it shows the next one with its day name. The
 * day is Sosúa's, not the visitor's.
 */
(function () {
  'use strict';

  /**
   * The night to show for a given weekday: today's, or the next one (wrapping round the week).
   * @param {Array<{day: number}>} nights - Nights, any order.
   * @param {number} today - Weekday, 0 = Sunday.
   * @returns {{night: object, isToday: boolean}} The night and whether it is today.
   */
  function pickNight(nights, today) {
    var sorted = nights.slice().sort(function (a, b) { return a.day - b.day; });
    var night = sorted.filter(function (n) { return n.day >= today; })[0] || sorted[0];
    return { night: night, isToday: night.day === today };
  }

  /**
   * Writes the card text for a weekday.
   * @param {Element} card - The [data-tonight] element.
   * @param {number} today - Weekday, 0 = Sunday.
   * @returns {void}
   */
  function render(card, today) {
    var label = card.querySelector('[data-tonight-text]');
    var nights;
    var names;
    try {
      nights = JSON.parse(card.getAttribute('data-nights') || '[]');
      names = JSON.parse(card.getAttribute('data-day-names') || '[]');
    } catch (error) {
      return;
    }
    if (!label || !nights.length) return;
    var pick = pickNight(nights, today);
    var when = pick.isToday ? card.getAttribute('data-today-label') : names[pick.night.day];
    // The dot stays with the day (\u00A0 is a non-breaking space): on phones the text takes two lines.
    label.textContent = when + '\u00A0· ' + pick.night.where;
  }

  /**
   * The weekday in Sosúa (Atlantic Standard Time, no daylight saving), whatever the visitor's
   * clock: someone planning from Europe late in the evening still sees Sosúa's night.
   * @param {Date} date - A moment.
   * @returns {number} Weekday in Sosúa, 0 = Sunday.
   */
  function sosuaDay(date) {
    try {
      var name = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Santo_Domingo', weekday: 'short' }).format(date);
      var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(name);
      return day >= 0 ? day : date.getDay();
    } catch (error) {
      return date.getDay();
    }
  }

  window.DSTonight = { pickNight: pickNight, render: render, sosuaDay: sosuaDay };

  var card = document.querySelector('[data-tonight]');
  if (card) render(card, sosuaDay(new Date()));
})();
