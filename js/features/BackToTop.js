/**
 * BackToTop — shows the floating "↑" button after the user scrolls past a
 * threshold and smooth-scrolls to the top when clicked.
 */
(function (App) {
  'use strict';

  var SHOW_AFTER_PX = 400;

  class BackToTop {
    /** @param {HTMLButtonElement} button */
    constructor(button) {
      this.button = button;
    }

    init() {
      window.addEventListener('scroll', this._onScroll.bind(this), { passive: true });
      this.button.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      return this;
    }

    /** @private */
    _onScroll() {
      this.button.classList.toggle('vis', window.scrollY > SHOW_AFTER_PX);
    }
  }

  App.BackToTop = BackToTop;
})(window.App = window.App || {});
