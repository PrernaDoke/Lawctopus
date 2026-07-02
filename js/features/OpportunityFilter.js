/**
 * OpportunityFilter — the sidebar "Choose the Right Opportunity!" widget.
 *
 * Responsibilities: the placeholder→native-date-picker swap on the deadline
 * inputs, and validating/applying the filter selection. Reads its own field
 * values and reports through the injected ToastService.
 */
(function (App) {
  'use strict';

  class OpportunityFilter {
    /**
     * @param {Object} options
     * @param {HTMLElement}        options.root      Filter widget container.
     * @param {HTMLButtonElement}  options.applyBtn
     * @param {{show:Function}}    options.toast
     */
    constructor(options) {
      this.root = options.root;
      this.applyBtn = options.applyBtn;
      this.toast = options.toast;
    }

    init() {
      this._wireDateInputs();
      this.applyBtn.addEventListener('click', this._onApply.bind(this));
      return this;
    }

    /**
     * @private
     * Text inputs that become real date pickers on focus, and revert to text
     * (keeping the placeholder) when left blank. Done in JS so the markup
     * stays free of inline `onfocus`/`onblur` handlers.
     */
    _wireDateInputs() {
      this.root.querySelectorAll('.js-date-input').forEach(function (input) {
        input.addEventListener('focus', function () { input.type = 'date'; });
        input.addEventListener('blur', function () {
          if (!input.value) { input.type = 'text'; }
        });
      });
    }

    /** @private */
    _onApply() {
      var hasSelection = this._selectValues().some(function (value) {
        return value !== '';
      });

      if (!hasSelection) {
        this.toast.show('Please select at least one filter.');
        return;
      }
      this.toast.show('Filters applied! Showing results…');
    }

    /** @private @returns {string[]} */
    _selectValues() {
      return Array.prototype.map.call(
        this.root.querySelectorAll('.f-select'),
        function (select) { return select.value; }
      );
    }
  }

  App.OpportunityFilter = OpportunityFilter;
})(window.App = window.App || {});
