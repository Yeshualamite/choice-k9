/**
 * ChoiceK9 Academy — Course Catalog (ctcLink-style browser).
 * Search + filter classes (lifestyle, skill set, job, quarter, credits, mode).
 * Each course shows once (its sections/modes are grouped into one card with a
 * section picker). You can add a single class, remove it directly, or add an
 * entire pathway (which adds every class individually so it stays editable).
 */
(function () {
  'use strict';

  var DATA = window.CK9;
  var CART = window.CK9Cart;
  var UI = window.CK9UI;
  var esc = (UI && UI.escapeHtml) || function (s) { return s; };
  if (!DATA || !CART) return;

  var CFG = DATA.CONFIG;
  var money = DATA.formatMoney;

  var els = {
    search: document.getElementById('f-search'),
    lifestyle: document.getElementById('f-lifestyle'),
    skillset: document.getElementById('f-skillset'),
    job: document.getElementById('f-job'),
    quarter: document.getElementById('f-quarter'),
    mode: document.getElementById('f-mode'),
    credits: document.getElementById('f-credits'),
    clear: document.querySelector('[data-clear]'),
    results: document.querySelector('[data-results]'),
    count: document.querySelector('[data-count]'),
    quarterLoad: document.querySelector('[data-quarter-load]'),
    pathwayBanner: document.querySelector('[data-pathway-banner]'),
    completedPathways: document.querySelector('[data-completed-pathways]'),
    checkoutBtn: document.querySelector('[data-checkout-btn]'),
    checkoutCount: document.querySelector('[data-checkout-count]'),
    filterToggle: document.querySelector('[data-filter-toggle]'),
    filters: document.querySelector('[data-filters]')
  };

  /* ---- Build filter dropdowns ---- */
  function opt(value, label) { return '<option value="' + esc(value) + '">' + esc(label) + '</option>'; }

  function buildFilters() {
    els.lifestyle.innerHTML = opt('', 'All Lifestyles') +
      DATA.lifestyles.map(function (p) { return opt(p.id, p.title); }).join('');
    els.skillset.innerHTML = opt('', 'All Skills') +
      DATA.skillsets.map(function (p) { return opt(p.id, p.title); }).join('');
    if (els.job) {
      els.job.innerHTML = opt('', 'All Jobs') +
        DATA.jobs.map(function (p) { return opt(p.id, p.title); }).join('');
    }
    els.quarter.innerHTML = opt('', 'Any Quarter') +
      CFG.quarters.map(function (q) { return opt(q, q); }).join('');
    els.mode.innerHTML = opt('', 'Any Mode') +
      CFG.modes.map(function (m) { return opt(m, m); }).join('');
    var creditVals = {};
    DATA.allCourses.forEach(function (c) { creditVals[c.credits] = true; });
    var sorted = Object.keys(creditVals).map(Number).sort(function (a, b) { return a - b; });
    els.credits.innerHTML = opt('', 'Any Credits') +
      sorted.map(function (c) { return opt(String(c), c + ' credits'); }).join('');
  }

  /* ---- Read filters -> query object ---- */
  function readFilters() {
    var type = '';
    var programId = '';
    if (els.lifestyle.value) { programId = els.lifestyle.value; type = 'lifestyle'; }
    else if (els.skillset.value) { programId = els.skillset.value; type = 'skillset'; }
    else if (els.job && els.job.value) { programId = els.job.value; type = 'job'; }
    return {
      search: els.search.value,
      type: type,
      programId: programId,
      quarter: els.quarter.value,
      mode: els.mode.value,
      minCredits: els.credits.value ? Number(els.credits.value) : 0,
      maxCredits: els.credits.value ? Number(els.credits.value) : 0
    };
  }

  function typeLabel(type) {
    if (type === 'lifestyle') return 'Lifestyle';
    if (type === 'job') return 'Job';
    return 'Skill Set';
  }
  function pathwayWord(type) {
    if (type === 'lifestyle') return 'pathway';
    if (type === 'job') return 'career path';
    return 'skill set';
  }

  function cartItemFor(code) {
    var found = null;
    CART.getItems().forEach(function (i) { if (i.kind === 'course' && i.code === code) found = i; });
    return found;
  }

  /* ---- Render one course card (sections grouped under a picker) ---- */
  function courseMarkup(course, sections) {
    var inCart = cartItemFor(course.code);
    // Modes are universal (In-Person / Hybrid / Remote) — the picker offers the
    // same delivery options for every course.
    var sectionOptions = sections.map(function (s) {
      return '<option value="' + esc(s.id) + '">' + esc(s.mode) + '</option>';
    }).join('');

    var actions;
    if (inCart) {
      actions =
        '<span class="ak-row-cost">' + money(course.cost) + '</span>' +
        '<div class="ak-incart-line">In Cart · ' + esc(inCart.mode) + '</div>' +
        '<button class="ak-btn-add is-in-cart" data-remove-code="' + esc(course.code) + '">Remove ✕</button>';
    } else {
      actions =
        '<span class="ak-row-cost">' + money(course.cost) + '</span>' +
        '<select class="ak-select ak-row-section" data-section-select="' + esc(course.code) + '" aria-label="Choose a delivery mode for ' + esc(course.code) + '">' + sectionOptions + '</select>' +
        '<button class="ak-btn-add" data-add-code="' + esc(course.code) + '">Add</button>';
    }

    return '' +
      '<div class="ak-section-row">' +
        '<div>' +
          '<div class="ak-row-code">' + esc(course.code) + '</div>' +
          '<div class="ak-row-sec">' + esc(course.level) + '</div>' +
        '</div>' +
        '<div class="ak-row-main">' +
          '<h3>' + esc(course.name) + '</h3>' +
          '<div class="ak-row-prog">' + esc(course.programTitle) + '</div>' +
          '<p class="ak-row-desc">' + esc(course.desc) + '</p>' +
          '<div class="ak-chip-row">' +
            '<span class="ak-chip ak-chip-type">' + typeLabel(course.programType) + '</span>' +
            '<span class="ak-chip ak-chip-credits">' + course.credits + ' cr</span>' +
          '</div>' +
        '</div>' +
        '<div class="ak-row-actions">' + actions + '</div>' +
      '</div>';
  }

  function render() {
    var groups = DATA.filterCourses(readFilters());
    els.count.textContent = groups.length + (groups.length === 1 ? ' class' : ' classes') + ' found';

    if (!groups.length) {
      els.results.innerHTML = '<div class="ak-empty"><p style="font-size:1.1rem;margin-bottom:0.5rem;">No classes match your filters.</p><p>Try clearing a filter or searching a different term.</p></div>';
    } else {
      els.results.innerHTML = groups.map(function (g) { return courseMarkup(g.course, g.sections); }).join('');
      bindRowButtons();
    }
    renderCompletedPathways();
    renderPathwayBanner();
    renderQuarterLoad();
    updateCheckoutButton();
  }

  /* ---- Persistent "remove whole pathway" controls ----
     Once an entire pathway is in the cart it can be removed here at any time,
     regardless of the active filters. */
  function renderCompletedPathways() {
    if (!els.completedPathways) return;
    var ids = CART.completedPathwayIds();
    if (!ids.length) { els.completedPathways.innerHTML = ''; return; }

    var rows = ids.map(function (pid) {
      var program = DATA.getProgram(pid);
      if (!program) return '';
      var word = pathwayWord(program.type);
      return '' +
        '<div class="ak-completed-row">' +
          '<div>' +
            '<span class="ak-pathway-badge">✓ Complete</span> ' +
            '<strong>' + esc(program.title) + '</strong> ' +
            '<span class="ak-completed-meta">' + program.courseCount + ' classes · ' + program.requiredCredits + ' credits</span>' +
          '</div>' +
          '<button class="btn btn-ghost" data-remove-pathway="' + esc(program.id) + '">Remove whole ' + word + '</button>' +
        '</div>';
    }).join('');

    els.completedPathways.innerHTML =
      '<div class="ak-completed-head">Enrolled pathways</div>' + rows;

    Array.prototype.forEach.call(els.completedPathways.querySelectorAll('[data-remove-pathway]'), function (btn) {
      btn.addEventListener('click', function () {
        var pid = btn.getAttribute('data-remove-pathway');
        var program = DATA.getProgram(pid);
        CART.removePathway(pid);
        if (UI) UI.toast('Removed ' + (program ? pathwayWord(program.type) : 'pathway') + ' from cart');
        render();
      });
    });
  }

  /* ---- Floating checkout button (count + enabled state) ---- */
  function updateCheckoutButton() {
    if (!els.checkoutBtn) return;
    var t = CART.totals();
    els.checkoutBtn.classList.toggle('is-empty', !t.itemCount);
    if (els.checkoutCount) {
      if (t.itemCount > 0) {
        els.checkoutCount.textContent = t.itemCount > 99 ? '99+' : String(t.itemCount);
        els.checkoutCount.hidden = false;
      } else {
        els.checkoutCount.hidden = true;
      }
    }
  }

  /* ---- "Add / remove an entire pathway" banner ---- */
  function renderPathwayBanner() {
    if (!els.pathwayBanner) return;
    var f = readFilters();
    if (!f.programId) { els.pathwayBanner.innerHTML = ''; return; }
    var program = DATA.getProgram(f.programId);
    if (!program) { els.pathwayBanner.innerHTML = ''; return; }

    var complete = CART.hasPathway(program.id);
    var word = pathwayWord(program.type);
    var html =
      '<div class="ak-pathway-banner-inner">' +
        '<div>' +
          '<strong>' + esc(program.title) + ' ' + word + '</strong>' +
          '<span>' + program.courseCount + ' classes · ' + program.requiredCredits + ' credits · ' + money(program.totalCost) + '</span>' +
        '</div>' +
        (complete
          ? '<button class="btn btn-ghost" data-remove-pathway="' + esc(program.id) + '">Remove whole ' + word + '</button>'
          : '<button class="btn btn-primary" data-add-pathway="' + esc(program.id) + '">Add entire ' + word + '</button>') +
      '</div>' +
      '<p class="ak-pathway-banner-note">Adds every class individually so you can still swap sections or remove any one. Add single classes below, or build the full ' + word + ' at once.</p>';
    els.pathwayBanner.innerHTML = html;

    var addBtn = els.pathwayBanner.querySelector('[data-add-pathway]');
    if (addBtn) addBtn.addEventListener('click', function () {
      var res = CART.addPathway(program.id);
      if (UI) UI.toast(res && res.added ? 'Added ' + res.added + ' classes to cart' : 'Pathway already in cart');
      render();
    });
    var rmBtn = els.pathwayBanner.querySelector('[data-remove-pathway]');
    if (rmBtn) rmBtn.addEventListener('click', function () {
      CART.removePathway(program.id);
      if (UI) UI.toast('Removed ' + word + ' from cart');
      render();
    });
  }

  function renderQuarterLoad() {
    var t = CART.totals();
    if (!t.itemCount) { els.quarterLoad.textContent = ''; return; }
    els.quarterLoad.textContent = t.itemCount + ' in cart · ' + t.credits + ' credits';
  }

  function bindRowButtons() {
    Array.prototype.forEach.call(els.results.querySelectorAll('[data-add-code]'), function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-add-code');
        var sel = els.results.querySelector('[data-section-select="' + code + '"]');
        var sectionId = sel ? sel.value : null;
        if (!sectionId) return;
        var section = DATA.getSection(sectionId);
        if (!section) return;

        if (CART.wouldExceedQuarter(section.quarter, section.credits)) {
          if (UI) UI.toast('⚠ ' + section.quarter + ' would exceed ' + CFG.maxCreditsPerQuarter + ' credits. Try another section.');
          return;
        }
        var res = CART.addSection(sectionId);
        if (res && res.ok && UI) UI.toast('Added to cart');
        render();
      });
    });
    Array.prototype.forEach.call(els.results.querySelectorAll('[data-remove-code]'), function (btn) {
      btn.addEventListener('click', function () {
        var code = btn.getAttribute('data-remove-code');
        var item = cartItemFor(code);
        if (item) CART.removeItem(item.uid);
        render();
      });
    });
  }

  /* ---- Filter events ---- */
  function exclusiveProgram(changed) {
    [els.lifestyle, els.skillset, els.job].forEach(function (sel) {
      if (sel && sel !== changed) sel.value = '';
    });
    syncUrl();
    render();
  }

  function syncUrl() {
    var params = new URLSearchParams();
    var pid = els.lifestyle.value || els.skillset.value || (els.job && els.job.value) || '';
    if (pid) params.set('program', pid);
    var qs = params.toString();
    history.replaceState(null, '', 'catalog.html' + (qs ? '?' + qs : ''));
  }

  els.search.addEventListener('input', render);
  els.lifestyle.addEventListener('change', function () { exclusiveProgram(els.lifestyle); });
  els.skillset.addEventListener('change', function () { exclusiveProgram(els.skillset); });
  if (els.job) els.job.addEventListener('change', function () { exclusiveProgram(els.job); });
  els.quarter.addEventListener('change', render);
  els.mode.addEventListener('change', render);
  els.credits.addEventListener('change', render);
  els.clear.addEventListener('click', function () {
    els.search.value = '';
    els.lifestyle.value = '';
    els.skillset.value = '';
    if (els.job) els.job.value = '';
    els.quarter.value = '';
    els.mode.value = '';
    els.credits.value = '';
    syncUrl();
    render();
  });

  // Mobile filter toggle
  if (els.filterToggle) {
    els.filterToggle.addEventListener('click', function () {
      var open = els.filters.classList.toggle('is-open');
      els.filterToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      els.filterToggle.textContent = open ? 'Hide Filters' : 'Show Filters';
    });
  }

  // Keep buttons in sync if the cart changes elsewhere.
  document.addEventListener('ck9-cart-change', function () { render(); });

  /* ---- Deep link: ?program=<id> preselects the matching dropdown ---- */
  function applyDeepLink() {
    var pid = (new URLSearchParams(window.location.search).get('program') || '').toLowerCase();
    if (!pid) return;
    var program = DATA.getProgram(pid);
    if (!program) return;
    if (program.type === 'lifestyle') els.lifestyle.value = pid;
    else if (program.type === 'job' && els.job) els.job.value = pid;
    else els.skillset.value = pid;
  }

  /* ---- init ---- */
  buildFilters();
  applyDeepLink();
  render();
})();
