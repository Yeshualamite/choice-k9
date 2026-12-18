/**
 * ChoiceK9 Academy — Program detail page (lifestyle or skill set).
 * Reads ?id=<programId>, renders the hero, curriculum, graduation
 * recognition, and wires the "Enroll" button (adds the pathway bundle
 * to the cart, then sends the owner to the enrollment review page).
 */
(function () {
  'use strict';

  var DATA = window.CK9;
  var CART = window.CK9Cart;
  var UI = window.CK9UI;
  var esc = (UI && UI.escapeHtml) || function (s) { return s; };
  var root = document.querySelector('[data-program-root]');
  if (!DATA || !root) return;

  function getId() {
    return (new URLSearchParams(window.location.search).get('id') || '').trim().toLowerCase();
  }

  function notFound() {
    root.innerHTML =
      '<section class="ak-hero"><div class="ak-hero-inner">' +
        '<span class="ak-eyebrow">ChoiceK9 Academy</span>' +
        '<h1>Program Not Found</h1>' +
        '<p class="ak-lead">We couldn\'t find that training pathway. Browse our programs to find the right fit for you and your dog.</p>' +
        '<div class="ak-btn-row ak-mt-lg">' +
          '<a class="btn btn-primary" href="lifestyles.html">View Lifestyles</a>' +
          '<a class="btn btn-ghost" href="lifestyles.html?view=skillsets">View Skills</a>' +
          '<a class="btn btn-ghost" href="lifestyles.html?view=jobs">View Jobs</a>' +
        '</div>' +
      '</div></section>';
  }

  function listItems(arr) {
    return arr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('');
  }
  function tags(arr) {
    return arr.map(function (x) { return '<span class="ak-tag">' + esc(x) + '</span>'; }).join('');
  }

  function curriculumRows(courses) {
    return courses.map(function (c) {
      return '<tr>' +
        '<td class="ak-course-code">' + esc(c.code) + '</td>' +
        '<td>' + esc(c.name) + '</td>' +
        '<td class="ak-cr">' + c.credits + '</td>' +
        '<td><span class="ak-level-chip">' + esc(c.level) + '</span></td>' +
      '</tr>';
    }).join('');
  }

  function render(program) {
    var isLifestyle = program.type === 'lifestyle';
    var isJob = program.type === 'job';
    var typeLabel = isLifestyle ? 'Lifestyle Pathway' : (isJob ? 'Career Path' : 'Skill Set Program');
    var pathwayWord = isLifestyle ? 'pathway' : (isJob ? 'career path' : 'skill set');
    var enrollLabel = isLifestyle
      ? 'Enroll in ' + program.title + ' Pathway'
      : (isJob ? 'Enroll in ' + program.title + ' Career Path' : 'Enroll in ' + program.title);
    var gradLabel = (isLifestyle || isJob) ? program.title + ' Graduate' : program.title + ' Specialist';

    document.title = program.title + ' - ChoiceK9 Academy';

    var html = '';

    /* Hero — title/info on the left, core-behavior tags on the right */
    html +=
      '<section class="ak-program-hero">' +
        '<img class="ak-program-hero-img" src="' + program.image + '" alt="' + esc(program.title) + '">' +
        '<div class="ak-program-hero-inner">' +
          '<div class="ak-program-hero-main">' +
            '<div class="ak-badge-row">' +
              '<span class="ak-badge ak-badge-accent">' + typeLabel + '</span>' +
              '<span class="ak-badge">' + program.requiredCredits + ' credits</span>' +
            '</div>' +
            '<h1>' + esc(program.title) + ' <span class="ak-prefix-inline">(' + esc(program.prefix) + ')</span></h1>' +
            '<p class="ak-tagline">' + esc(program.tagline) + '</p>' +
            '<button class="btn btn-primary" data-enroll type="button">Enroll</button>' +
          '</div>' +
          '<div class="ak-program-hero-side">' +
            '<span class="ak-hero-tags-label">Core Behaviors</span>' +
            '<div class="ak-tag-list ak-tag-list-ondark">' + tags(program.coreBehaviors) + '</div>' +
          '</div>' +
        '</div>' +
      '</section>';

    /* Program overview (now folds in the expected-graduate outcome) */
    var ownersAside = isLifestyle
      ? '<aside class="ak-list-card"><h3>For Owners Who…</h3><ul class="ak-check-list">' + listItems(program.forOwnersWho) + '</ul></aside>'
      : '';
    html +=
      '<section class="ak-section"><div class="ak-narrow">' +
        '<div class="ak-overview-grid' + (ownersAside ? '' : ' ak-overview-grid-single') + '">' +
          '<div class="ak-overview">' +
            '<h2>Program Overview</h2>' +
            '<p>' + esc(program.overview) + '</p>' +
            (!isLifestyle && program.type === 'skillset'
              ? '<p class="ak-cost-note">Skill sets are behavioral bundles — enroll in as many as you like alongside any lifestyle pathway.</p>'
              : '') +
            (program.note ? '<div class="ak-disclaimer">' + esc(program.note) + '</div>' : '') +
          '</div>' +
          ownersAside +
        '</div>' +
      '</div></section>';

    /* Curriculum */
    html +=
      '<section class="ak-section ak-section-alt"><div class="ak-narrow">' +
        '<div class="ak-curriculum-head">' +
          '<h2 style="margin:0;">' + esc(program.title) + ' Curriculum</h2>' +
          '<span class="ak-credits-pill">Required Credits: ' + program.requiredCredits + '</span>' +
        '</div>' +
        '<div class="ak-table-wrap"><table class="ak-table">' +
          '<thead><tr><th>Course</th><th>Name</th><th>Credits</th><th>Level</th></tr></thead>' +
          '<tbody>' + curriculumRows(program.courses) + '</tbody>' +
          '<tfoot><tr><td colspan="2">Total — full ' + pathwayWord + '</td><td class="ak-cr">' + program.requiredCredits + '</td><td>' + DATA.formatMoney(program.totalCost) + '</td></tr></tfoot>' +
        '</table></div>' +
        '<div class="ak-enroll-bar">' +
          '<div class="ak-btn-row">' +
            '<button class="btn btn-primary" data-enroll type="button">' + esc(enrollLabel) + '</button>' +
            '<a class="btn btn-secondary" href="catalog.html?program=' + encodeURIComponent(program.id) + '">Browse Catalog</a>' +
          '</div>' +
          '<p class="ak-enroll-note">Enrolling adds every class in this ' + pathwayWord + ' to your cart individually, so you can still swap sections or remove any one. ' +
          'Prefer to pick and choose? <a href="catalog.html?program=' + encodeURIComponent(program.id) + '">Build a custom plan in the catalog.</a></p>' +
        '</div>' +
      '</div></section>';

    /* Graduation & Recognition */
    html +=
      '<section class="ak-section ak-grad"><div class="ak-narrow ak-center">' +
        '<h2 class="ak-section-title">Graduation &amp; Recognition</h2>' +
        '<p class="ak-section-sub">Completing the ' + pathwayWord + ' is a real milestone — and we celebrate it.</p>' +
        '<div class="ak-grad-grid">' +
          '<div class="ak-grad-card">' +
            '<span class="ak-grad-icon">📜</span><h3>Graduation Certificate</h3>' +
            '<p>A professionally designed completion certificate, including:</p>' +
            '<ul><li>Dog\'s name &amp; owner\'s name</li><li>Program completed</li><li>Graduation date</li><li>ChoiceK9 Academy branding</li><li>Trainer signature</li></ul>' +
          '</div>' +
          '<div class="ak-grad-card">' +
            '<span class="ak-grad-icon">🧣</span><h3>Graduation Bandanna</h3>' +
            '<p>A premium custom “<strong>' + esc(gradLabel) + '</strong>” bandanna — a visible badge of accomplishment to wear proudly on outings, at events, and in photos.</p>' +
          '</div>' +
          '<div class="ak-grad-card">' +
            '<span class="ak-grad-icon">🎓</span><h3>Recognition</h3>' +
            '<p>Graduation is meaningful and rewarding for both dog and owner — a celebration of the work you put in together.</p>' +
          '</div>' +
        '</div>' +
        '<p class="ak-future-note">Coming soon for graduates: digital badges, graduation photos &amp; announcements, alumni recognition, advanced pathways, and continuing education.</p>' +
      '</div></section>';

    root.innerHTML = html;

    // Wire every enroll button on the page.
    Array.prototype.forEach.call(root.querySelectorAll('[data-enroll]'), function (btn) {
      btn.addEventListener('click', function () {
        if (CART) CART.addPathway(program.id);
        window.location.href = 'enroll.html';
      });
    });
  }

  var id = getId();
  var program = DATA.getProgram(id);
  if (!program) { notFound(); return; }
  render(program);
})();
