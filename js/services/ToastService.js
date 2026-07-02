/**
 * ToastService — owns transient toast notifications.
 *
 * Single Responsibility: the only thing in the app that knows how a toast is
 * built, shown and torn down. Other features depend on the small `show()`
 * surface, not on the DOM details — so toast styling/behaviour can change in
 * one place (Open/Closed).
 */
(function (App) {
  'use strict';

  var AUTO_DISMISS_MS = 3200;

  class ToastService {
    /** @param {HTMLElement} container Element that holds stacked toasts. */
    constructor(container) {
      /** @private */
      this.container = container;
    }

    /** @param {string} message Text to display. */
    show(message) {
      var toast = document.createElement('div');
      toast.className = 'toast';
      toast.textContent = message;
      this.container.appendChild(toast);

      window.setTimeout(function () {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, AUTO_DISMISS_MS);
    }
  }

  App.ToastService = ToastService;
})(window.App = window.App || {});
