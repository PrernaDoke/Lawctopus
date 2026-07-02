/**
 * NewsletterForm — handles subscribe submissions for every `.js-newsletter`
 * form (the main strip and the sidebar widget share one behaviour).
 *
 * Depends on a ToastService for feedback (injected) rather than reaching for a
 * global — so the feedback channel is swappable.
 */
(function (App) {
  'use strict';

  class NewsletterForm {
    /**
     * @param {Object} options
     * @param {NodeListOf<HTMLFormElement>|HTMLFormElement[]} options.forms
     * @param {{show:Function}} options.toast
     */
    constructor(options) {
      this.forms = options.forms;
      this.toast = options.toast;
    }

    init() {
      Array.prototype.forEach.call(this.forms, function (form) {
        form.addEventListener('submit', this._onSubmit.bind(this));
      }, this);
      return this;
    }

    /** @private */
    _onSubmit(event) {
      event.preventDefault();
      var input = event.currentTarget.querySelector('input[type="email"]');
      if (!input) { return; }
      this.toast.show('✅ Subscribed! Check ' + input.value + ' for confirmation.');
      input.value = '';
    }
  }

  App.NewsletterForm = NewsletterForm;
})(window.App = window.App || {});
