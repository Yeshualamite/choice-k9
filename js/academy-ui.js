/**
 * ChoiceK9 Academy — Shared UI helpers
 * Loaded on every academy page (after academy-cart.js).
 *  - Corrects the fixed-nav content offset for academy pages only
 *    (the site logo makes the nav taller than the global 80px default).
 *  - Mounts a persistent mini-cart bar that links back to the review page.
 *  - Provides escapeHtml + a lightweight toast.
 * Publishes window.CK9UI.
 */
(function (global) {
  'use strict';

  var doc = global.document;

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---- Nav offset (academy pages only) ---- */
  function syncNavOffset() {
    var nav = doc.querySelector('.main-nav');
    if (!nav) return;
    // Measure only when the mobile menu is closed so we don't pad to the
    // expanded menu height.
    var menu = nav.querySelector('.nav-menu');
    if (menu && menu.classList.contains('active')) return;
    var h = Math.round(nav.getBoundingClientRect().height);
    if (h > 0) doc.documentElement.style.setProperty('--nav-height', h + 'px');
  }

  function initNavOffset() {
    syncNavOffset();
    // Re-measure after fonts/logo load and on resize.
    global.addEventListener('load', syncNavOffset);
    var t;
    global.addEventListener('resize', function () {
      clearTimeout(t);
      t = setTimeout(syncNavOffset, 150);
    });
    // The logo image can change height once decoded.
    var logo = doc.querySelector('.main-nav .logo');
    if (logo && !logo.complete) logo.addEventListener('load', syncNavOffset);
  }

  /* ---- Toast ---- */
  var toastTimer;
  function toast(message) {
    var el = doc.querySelector('.ak-toast');
    if (!el) {
      el = doc.createElement('div');
      el.className = 'ak-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      doc.body.appendChild(el);
    }
    el.textContent = message;
    requestAnimationFrame(function () { el.classList.add('is-visible'); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-visible'); }, 2400);
  }

  /* The old sticky "Review & Enroll" cart bar was removed in favor of a
     cart icon in the main nav (see js/header.js). mountCartBar is kept as a
     no-op so any stray caller stays safe. */
  function mountCartBar() { return null; }

  global.CK9UI = {
    escapeHtml: escapeHtml,
    toast: toast,
    mountCartBar: mountCartBar,
    syncNavOffset: syncNavOffset
  };

  // Run nav offset as soon as possible.
  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', initNavOffset);
  } else {
    initNavOffset();
  }
})(typeof window !== 'undefined' ? window : this);
