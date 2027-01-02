/**
 * contact.js — Sends the forms of the page ([data-contact-form]) without leaving it: the one in the
 * popup of the email address (write.js), on every page, and the booking one of the excursions.
 *
 * Without this script the booking form still works: the browser posts it to Formspree, which shows its own
 * "thank you" page. That is also the way out when Formspree does not take the message from here, as
 * when it wants the visitor to prove they are not a robot: the form is then posted the plain way.
 * What happens to the message is described in src/data/privacy.mjs: change both.
 */
(function () {
  'use strict';

  if (!window.fetch || !window.FormData) return;

  Array.prototype.forEach.call(document.querySelectorAll('[data-contact-form]'), function (form) {
    var button = form.querySelector('[data-contact-send]');
    var status = form.querySelector('[data-contact-status]');
    var done = form.parentNode.querySelector('[data-contact-done]');
    var isSending = false;

    /**
     * Writes a line under the button; screen readers read it out.
     * @param {string} [name] - Which sentence of the form: 'sending', 'invalid', 'busy' or 'failed'.
     *   None: the line is emptied.
     * @returns {void}
     */
    function say(name) {
      status.textContent = name ? form.getAttribute('data-' + name) : '';
    }

    /**
     * Lets the visitor try again. What they wrote stays in the form.
     * @param {string} [name] - Why it was not sent (see say()).
     * @returns {void}
     */
    function stop(name) {
      isSending = false;
      button.removeAttribute('aria-disabled');
      say(name);
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (isSending) return;
      isSending = true;
      button.setAttribute('aria-disabled', 'true'); // not "disabled", which would lose the focus
      say('sending');

      window.fetch(form.action, {
        method: 'POST',
        body: new window.FormData(form),
        headers: { Accept: 'application/json' }
      }).then(function (response) {
        if (response.ok) {
          stop();
          form.hidden = true;
          done.hidden = false;
          // The page just got shorter: bring the thanks back into view, clear of the bar.
          done.focus({ preventScroll: true });
          done.scrollIntoView({ block: 'center' });
        } else if (response.status === 422) {
          stop('invalid');
        } else if (response.status === 429) {
          stop('busy');
        } else if (response.status < 500) {
          stop();
          form.submit(); // the plain way: this does not fire "submit" again
        } else {
          stop('failed');
        }
      }).catch(function () {
        stop('failed');
      });
    });
  });
})();
