/**
 * write.js — The popup with the form to write to us. Every email address of the guide opens it
 * ([data-write-open]); contact.js sends the form.
 *
 * Next to an excursion the address carries its name and the message already begun: the popup then asks
 * for the day and the people too. What the visitor wrote stays if they close it and come back.
 * Without this script, or in a browser without <dialog>, the address opens the email program.
 */
(function () {
  'use strict';

  var dialog = document.querySelector('[data-write]');
  if (!dialog || !dialog.showModal) return;

  var form = dialog.querySelector('[data-contact-form]');
  var done = dialog.querySelector('[data-contact-done]');
  var title = dialog.querySelector('[data-write-title]');
  var text = dialog.querySelector('[data-write-text]');
  var message = dialog.querySelector('[data-write-message]');
  var subject = form.querySelector('[name="subject"]');
  var trip = dialog.querySelector('[data-write-trip]'); // only on the pages with excursions
  var general = { title: title.textContent, text: text.textContent, subject: subject.value };
  var begun = '';
  var pressedOutside = false;

  // The address is not in the page, where the robots that send spam look for it.
  form.action = 'https://formspree.io/f/' + form.getAttribute('data-form');

  /**
   * Prepares the form for what the visitor pressed.
   * @param {Element} link - The email address.
   * @returns {void}
   */
  function prepare(link) {
    var excursion = trip && link.getAttribute('data-excursion');
    if (form.hidden) { // the last message was sent: start again
      form.reset();
      form.hidden = false;
      done.hidden = true;
    }
    title.textContent = excursion ? link.getAttribute('data-name') : general.title;
    text.textContent = excursion ? trip.getAttribute('data-text') : general.text;
    subject.value = excursion ? trip.getAttribute('data-subject') : general.subject;
    if (trip) {
      trip.hidden = trip.disabled = !excursion; // a disabled field is neither asked for nor sent
      trip.querySelector('[name="excursion"]').value = excursion || '';
      // Today where the visitor is, as YYYY-MM-DD.
      trip.querySelector('[name="dia"]').min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    }
    if (!message.value || message.value === begun) {
      begun = (excursion && link.getAttribute('data-message')) || '';
      message.value = begun;
    }
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-write-open]'), function (link) {
    link.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      prepare(link);
      dialog.showModal();
    });
  });

  dialog.querySelector('[data-write-close]').addEventListener('click', function () { dialog.close(); });

  // Pressing outside closes it, but not when a selection of text that began inside ends there.
  dialog.addEventListener('mousedown', function (event) { pressedOutside = event.target === dialog; });
  dialog.addEventListener('click', function (event) {
    if (pressedOutside && event.target === dialog) dialog.close();
  });
})();
