/**
 * ChoiceK9 Academy — Lifestyles / Skill Sets landing page
 * Renders the vertical stack of square image cards and handles the
 * Lifestyles <-> Skill Sets toggle. Hover animation is pure CSS.
 */
(function () {
  'use strict';

  var DATA = window.CK9;
  if (!DATA) return;

  var VIEWS = {
    lifestyles: {
      list: DATA.lifestyles,
      kicker: 'Lifestyle Pathway',
      heroTitle: 'Choice Canines for Every Lifestyle',
      heroLead: 'Explore complete training pathways designed around how you live, travel, work, and spend time with your dog.',
      intro: 'Training pathways designed to develop the choice canine for your lifestyle.'
    },
    skillsets: {
      list: DATA.skillsets,
      kicker: 'Skill Set Program',
      heroTitle: 'Choice Skills for Every Dog',
      heroLead: 'Focused training bundles that teach your dog practical capabilities and standout tasks — enroll in as many as you like.',
      intro: 'Training pathways designed to teach your dog choice capabilities and tasks.'
    },
    jobs: {
      list: DATA.jobs,
      kicker: 'Career Path',
      heroTitle: 'Choice Jobs for Working Dogs',
      heroLead: 'Career-path programs that channel your dog\'s drive into purposeful work — from the field to the farm to facility visits.',
      intro: 'Training pathways designed to prepare your dog for a real working job.'
    }
  };

  var cardsEl = document.querySelector('[data-cards]');
  var introEl = document.querySelector('[data-view-intro]');
  var heroTitleEl = document.querySelector('[data-hero-title]');
  var heroLeadEl = document.querySelector('[data-hero-lead]');
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll('.ak-toggle button'));
  var fabEl = document.querySelector('[data-fab]');
  var fabHelpEl = document.querySelector('[data-fab-help]');
  var sectionEl = document.querySelector('[data-cards-section]');

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function cardMarkup(program, kicker) {
    return '' +
      '<a class="ak-card" href="program.html?id=' + encodeURIComponent(program.id) + '" aria-label="' + escapeHtml(program.title) + ' — view program">' +
        '<img class="ak-card-img" src="' + program.image + '" alt="' + escapeHtml(program.title) + '" loading="lazy">' +
        '<div class="ak-card-overlay">' +
          '<span class="ak-card-kicker">' + escapeHtml(kicker) + '</span>' +
          '<h3 class="ak-card-title">' + escapeHtml(program.title) + '</h3>' +
          '<p class="ak-card-tagline">' + escapeHtml(program.tagline) + '</p>' +
          '<span class="ak-card-cue">View Program &rarr;</span>' +
        '</div>' +
      '</a>';
  }

  function render(viewKey) {
    var view = VIEWS[viewKey] || VIEWS.lifestyles;
    cardsEl.innerHTML = view.list.map(function (p) { return cardMarkup(p, view.kicker); }).join('');
    if (introEl) introEl.textContent = view.intro;
    if (heroTitleEl) heroTitleEl.textContent = view.heroTitle;
    if (heroLeadEl) heroLeadEl.textContent = view.heroLead;

    tabButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-view') === viewKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    var titleMap = { skillsets: 'Skills', jobs: 'Jobs', lifestyles: 'Lifestyles' };
    document.title = (titleMap[viewKey] || 'Lifestyles') + ' - ChoiceK9 Academy';

    // The quiz prompt is only relevant to lifestyles.
    if (fabEl) fabEl.classList.toggle('is-lifestyles', viewKey === 'lifestyles');
    if (viewKey !== 'lifestyles') collapseHelp();
  }

  function viewFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var v = (params.get('view') || '').toLowerCase();
    if (v === 'skillsets' || v === 'skill-sets' || v === 'skills') return 'skillsets';
    if (v === 'jobs') return 'jobs';
    return 'lifestyles';
  }

  function setView(viewKey, pushUrl) {
    render(viewKey);
    if (pushUrl) {
      var url = viewKey === 'lifestyles' ? 'lifestyles.html' : 'lifestyles.html?view=' + viewKey;
      history.replaceState({ view: viewKey }, '', url);
    }
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      setView(btn.getAttribute('data-view'), true);
    });
  });

  // React to back/forward navigation that changes the query string.
  window.addEventListener('popstate', function () {
    render(viewFromUrl());
  });

  /* ---- Floating help + search bubbles ---- */
  function collapseHelp() {
    if (!fabHelpEl) return;
    fabHelpEl.classList.remove('is-open');
    var btn = fabHelpEl.querySelector('.ak-fab-help-btn');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  function toggleHelp(open) {
    if (!fabHelpEl) return;
    fabHelpEl.classList.toggle('is-open', open);
    var btn = fabHelpEl.querySelector('.ak-fab-help-btn');
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function initFab() {
    if (!fabEl || !sectionEl) return;

    // Click/tap toggles the quiz panel (hover handles desktop via CSS).
    if (fabHelpEl) {
      var helpBtn = fabHelpEl.querySelector('.ak-fab-help-btn');
      if (helpBtn) helpBtn.addEventListener('click', function () {
        toggleHelp(!fabHelpEl.classList.contains('is-open'));
      });
      // Close when focus/pointer leaves the whole item.
      document.addEventListener('click', function (e) {
        if (!fabHelpEl.contains(e.target)) collapseHelp();
      });
    }

    // Follow the screen only while the dark band fills the viewport — it
    // appears once the brown section scrolls up into view and hides again
    // once you scroll back above it or past its end.
    var shownOnce = false;
    function setActive(on) {
      if (on) {
        fabEl.hidden = false;
        if (!shownOnce) { shownOnce = true; requestAnimationFrame(function () { fabEl.classList.add('is-active'); }); }
        else fabEl.classList.add('is-active');
      } else {
        fabEl.classList.remove('is-active');
        collapseHelp();
      }
    }

    var ticking = false;
    function evaluate() {
      ticking = false;
      var r = sectionEl.getBoundingClientRect();
      var vh = window.innerHeight || document.documentElement.clientHeight;
      // Active when the section's top has risen into the upper ~45% of the
      // screen and its bottom is still on-screen.
      setActive(r.top < vh * 0.45 && r.bottom > 120);
    }
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(evaluate);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    evaluate();
  }

  render(viewFromUrl());
  initFab();
})();
