/**
 * PostCard — pure view component. Turns one Post (or a loading placeholder)
 * into a DOM node. No event wiring, no data fetching, no business rules.
 *
 * It builds nodes with createElement + textContent rather than innerHTML
 * string concatenation, so post titles can never break markup or inject HTML.
 */
(function (App) {
  'use strict';

  /** Small helper: create an element with a class and optional text. */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) { node.className = className; }
    if (text != null) { node.textContent = text; }
    return node;
  }

  class PostCard {
    /**
     * Build the article element for a real post.
     * @param {Post} post
     * @returns {HTMLElement}
     */
    static create(post) {
      var article = el('article', 'post-item');

      // Thumbnail
      var thumb = el('div', 'post-thumb');
      var thumbInner = el('div', 'post-thumb-inner', post.emoji);
      thumbInner.style.background = post.bg;
      thumb.appendChild(thumbInner);

      // Meta row: category / author / date  +  status badge
      var meta = el('div', 'post-meta');
      meta.appendChild(el('span', post.catCls, post.catLabel));
      meta.appendChild(el('span', 'meta-div', '/'));
      meta.appendChild(el('span', 'meta-who', post.author));
      meta.appendChild(el('span', 'meta-div', '/'));
      meta.appendChild(el('span', 'meta-date', post.date));

      var metaRow = el('div', 'post-meta-row');
      metaRow.appendChild(meta);
      metaRow.appendChild(PostCard._badge(post));

      // Title
      var title = el('a', 'post-title', post.title);
      title.href = '#';

      var body = el('div', 'post-body');
      body.appendChild(metaRow);
      body.appendChild(title);

      article.appendChild(thumb);
      article.appendChild(body);
      return article;
    }

    /**
     * Build a shimmering skeleton placeholder shown while content "loads".
     * @returns {HTMLElement}
     */
    static skeleton() {
      var article = el('article', 'post-item');

      var thumb = el('div', 'post-thumb');
      var thumbSkel = el('div', 'skel');
      thumbSkel.style.cssText = 'width:100%;height:100%;border-radius:5px';
      thumb.appendChild(thumbSkel);

      var body = el('div', 'post-body');
      body.style.cssText = 'display:flex;flex-direction:column;gap:9px';
      [['height:11px;width:55%'], ['height:15px;width:98%'], ['height:15px;width:85%']]
        .forEach(function (spec) {
          var line = el('div', 'skel');
          line.style.cssText = spec[0];
          body.appendChild(line);
        });

      article.appendChild(thumb);
      article.appendChild(body);
      return article;
    }

    /** @private */
    static _badge(post) {
      if (post.status === 'ongoing') {
        return el('span', 'sbadge s-ongoing', 'Ongoing');
      }
      return el('span', 'sbadge s-deadline', 'Deadline: ' + post.deadline);
    }
  }

  App.PostCard = PostCard;
})(window.App = window.App || {});
