/**
 * booking.js — Helps to fill in the booking form of the excursions page; contact.js sends it.
 *
 * The button of an excursion ([data-book], a link to the form) also chooses that excursion in it,
 * and the calendar starts today. Without this script the visitor chooses the excursion by hand.
 */
(function () {
  'use strict';

  var excursion = document.querySelector('[data-booking-excursion]');
  var day = document.querySelector('[data-booking-day]');
  if (!excursion || !day) return;

  /**
   * @param {number} number - A month or a day.
   * @returns {string} The number with two digits.
   */
  function twoDigits(number) {
    return (number < 10 ? '0' : '') + number;
  }

  // Not toISOString(), which gives the day in London: in the evening here it is already tomorrow.
  var today = new Date();
  day.min = [today.getFullYear(), twoDigits(today.getMonth() + 1), twoDigits(today.getDate())].join('-');

  Array.prototype.forEach.call(document.querySelectorAll('[data-book]'), function (button) {
    button.addEventListener('click', function () {
      excursion.value = button.getAttribute('data-book');
    });
  });
})();
