/**
 * PostFeed — owns the "Latest Updates" list and its pagination.
 *
 * Responsibilities: track how many posts are visible, render the current
 * slice, simulate loading (skeletons / spinner), and keep the Load-More
 * button in sync. It does NOT know how a single card looks — that's injected
 * as `renderer` (Dependency Inversion), so the card markup can change, or a
 * test can pass a fake renderer, without editing this class.
 */
(function (App) {
  'use strict';

  var SKELETON_COUNT = 5;
  var INITIAL_LOAD_MS = 450;
  var LOAD_MORE_MS = 600;

  class PostFeed {
    /**
     * @param {Object}   options
     * @param {HTMLElement} options.listEl       Container for the cards.
     * @param {HTMLButtonElement} options.loadMoreBtn
     * @param {Post[]}   options.posts            Full dataset.
     * @param {number}  [options.pageSize=6]      Items revealed per page.
     * @param {{create:Function, skeleton:Function}} options.renderer  Card factory.
     */
    constructor(options) {
      this.listEl = options.listEl;
      this.loadMoreBtn = options.loadMoreBtn;
      this.posts = options.posts;
      this.pageSize = options.pageSize || 6;
      this.renderer = options.renderer;
      this.shown = this.pageSize;
    }

    /** Wire events and perform the first (skeleton-driven) render. */
    init() {
      this.loadMoreBtn.addEventListener('click', this._onLoadMore.bind(this));
      this._renderInitial();
      return this;
    }

    /** @private First paint: show skeletons, then swap in the real slice. */
    _renderInitial() {
      this._clear();
      for (var i = 0; i < SKELETON_COUNT; i++) {
        this.listEl.appendChild(this.renderer.skeleton());
      }
      var self = this;
      window.setTimeout(function () {
        self._clear();
        self._appendSlice(0, self.shown);
        self._syncButton();
      }, INITIAL_LOAD_MS);
    }

    /** @private */
    _onLoadMore() {
      this.loadMoreBtn.textContent = 'Loading…';
      this.loadMoreBtn.disabled = true;

      var self = this;
      window.setTimeout(function () {
        var from = self.shown;
        self.shown = Math.min(self.shown + self.pageSize, self.posts.length);
        self._appendSlice(from, self.shown);
        self._syncButton();
      }, LOAD_MORE_MS);
    }

    /** @private Append posts in the half-open range [from, to). */
    _appendSlice(from, to) {
      var fragment = document.createDocumentFragment();
      this.posts.slice(from, to).forEach(function (post) {
        fragment.appendChild(this.renderer.create(post));
      }, this);
      this.listEl.appendChild(fragment);
    }

    /** @private Reflect whether more posts remain. */
    _syncButton() {
      var exhausted = this.shown >= this.posts.length;
      this.loadMoreBtn.textContent = exhausted ? 'No More Posts' : 'Load More';
      this.loadMoreBtn.disabled = exhausted;
    }

    /** @private */
    _clear() {
      this.listEl.replaceChildren();
    }
  }

  App.PostFeed = PostFeed;
})(window.App = window.App || {});
