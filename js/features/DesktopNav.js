/**
 * DesktopNav — manages the dropdown menus in the primary and secondary navs.
 *
 * One responsibility: open/close `.has-drop` menus (click to toggle, only one
 * open at a time, close on outside-click or Escape).
 */
(function (App) {
  'use strict';

  var DROP_SELECTOR = '.has-drop';
  var TRIGGER_SELECTOR = '.pnav-link,.snav-link';

  class DesktopNav {
    /** @param {Document|HTMLElement} [root=document] */
    constructor(root) {
      this.root = root || document;
    }

    init() {
      this._items = Array.prototype.slice.call(
        this.root.querySelectorAll(DROP_SELECTOR)
      );
      this._items.forEach(this._wireItem, this);

      document.addEventListener('click', this._onOutsideClick.bind(this));
      document.addEventListener('keydown', this._onKeydown.bind(this));
      return this;
    }

    /** @private */
    _wireItem(item) {
      var trigger = item.querySelector(TRIGGER_SELECTOR);
      if (!trigger) { return; }

      var self = this;
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        var wasOpen = item.classList.contains('open');
        self.closeAll();
        if (!wasOpen) { item.classList.add('open'); }
      });
    }

    /** @private */
    _onOutsideClick(event) {
      if (!event.target.closest(DROP_SELECTOR)) {
        this.closeAll();
      }
    }

    /** @private */
    _onKeydown(event) {
      if (event.key === 'Escape') { this.closeAll(); }
    }

    closeAll() {
      this._items.forEach(function (item) { item.classList.remove('open'); });
    }
  }

  App.DesktopNav = DesktopNav;
})(window.App = window.App || {});
