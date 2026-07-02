/**
 * MobileNav — the hamburger overlay and its collapsible sub-menus.
 *
 * Responsibilities: toggle the overlay (+ hamburger animation, aria state,
 * body scroll lock), close on outside-click, and expand/collapse the
 * `[data-mob-toggle]` sub-sections.
 */
(function (App) {
  'use strict';

  class MobileNav {
    /**
     * @param {Object} options
     * @param {HTMLButtonElement} options.hamButton
     * @param {HTMLElement}       options.overlay
     */
    constructor(options) {
      this.hamButton = options.hamButton;
      this.overlay = options.overlay;
    }

    init() {
      this.hamButton.addEventListener('click', this._toggle.bind(this));
      document.addEventListener('click', this._onOutsideClick.bind(this));

      this.overlay.querySelectorAll('[data-mob-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var sub = btn.nextElementSibling;
          if (sub) { sub.classList.toggle('open'); }
        });
      });
      return this;
    }

    /** @private */
    _toggle() {
      var isOpen = this.overlay.classList.toggle('open');
      this._reflect(isOpen);
    }

    /** @private */
    _onOutsideClick(event) {
      if (!this.overlay.classList.contains('open')) { return; }
      var clickedInside = this.overlay.contains(event.target) ||
        this.hamButton.contains(event.target);
      if (!clickedInside) { this.close(); }
    }

    close() {
      this.overlay.classList.remove('open');
      this._reflect(false);
    }

    /** @private Sync hamburger icon, aria-expanded and body scroll lock. */
    _reflect(isOpen) {
      this.hamButton.classList.toggle('open', isOpen);
      this.hamButton.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    }
  }

  App.MobileNav = MobileNav;
})(window.App = window.App || {});
