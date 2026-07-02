/**
 * main.js — composition root.
 *
 * The single place that touches the global `App` namespace: it grabs the DOM
 * elements, constructs each feature, injects shared dependencies (e.g. the
 * ToastService), and starts them. Every other file stays free of cross-feature
 * knowledge, so behaviour can be added or removed by editing only this wiring.
 *
 * All scripts use `defer`, so the DOM is parsed before this runs.
 */
(function (App) {
  'use strict';

  function $(id) { return document.getElementById(id); }

  function init() {
    // ----- Shared services -----
    var toast = new App.ToastService($('toastWrap'));

    // ----- Features -----
    new App.PostFeed({
      listEl: $('postList'),
      loadMoreBtn: $('loadMoreBtn'),
      posts: App.POSTS,
      pageSize: 6,
      renderer: App.PostCard
    }).init();

    new App.DesktopNav(document).init();

    new App.MobileNav({
      hamButton: $('hamBtn'),
      overlay: $('mobNav')
    }).init();

    new App.NewsletterForm({
      forms: document.querySelectorAll('.js-newsletter'),
      toast: toast
    }).init();

    new App.OpportunityFilter({
      root: document.querySelector('.filter-widget'),
      applyBtn: document.querySelector('[data-action="apply-filters"]'),
      toast: toast
    }).init();

    new App.BackToTop($('bttBtn')).init();

    // ----- Simple, one-off actions wired by data-action -----
    document.querySelector('[data-action="search"]')
      .addEventListener('click', function () { toast.show('Search coming soon!'); });
  }

  // `defer` guarantees parsing is done, but guard for safety if loaded eagerly.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window.App = window.App || {});
