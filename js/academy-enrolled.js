/**
 * ChoiceK9 Academy — Post-submission landing page.
 * Two states driven by ?status=:
 *   pending  -> "You're Not Done Yet!" (no enrollment code; consultation)
 *   welcome  -> "Welcome to ChoiceK9 Academy!" (valid code; welcome video)
 * Personalizes from the saved enrollment summary when available.
 */
(function () {
  'use strict';

  var DATA = window.CK9;
  var CART = window.CK9Cart;
  var UI = window.CK9UI;
  var esc = (UI && UI.escapeHtml) || function (s) { return s; };
  var root = document.querySelector('[data-enrolled-root]');
  if (!root) return;

  var status = (new URLSearchParams(window.location.search).get('status') || '').toLowerCase();
  var enrollment = CART ? CART.getEnrollment() : null;
  var program = (enrollment && enrollment.primary && DATA)
    ? DATA.getProgram(enrollment.primary.id)
    : null;

  // Infer state if param missing.
  if (status !== 'welcome' && status !== 'pending') {
    status = (enrollment && enrollment.validCode) ? 'welcome' : 'pending';
  }

  var timelineBand =
    '<section class="ak-section ak-section-alt"><div class="ak-narrow ak-center">' +
      '<div class="ak-timeline-band">' +
        '<h2>What Happens Next</h2>' +
        '<p>I\'ll personally follow up — expect to hear back within <strong>3–5 business days</strong>. Have questions in the meantime? Please don\'t hesitate to reach out sooner.</p>' +
      '</div>' +
      '<div class="ak-btn-row ak-mt-lg">' +
        '<a class="btn btn-primary" href="contact.html">Contact Me</a>' +
        '<a class="btn btn-ghost" href="lifestyles.html">Explore More Programs</a>' +
      '</div>' +
    '</div></section>';

  function planSummary() {
    if (!program) return '';
    return '<div class="ak-outcome-card ak-welcome-summary">' +
      '<h3>Your Plan: ' + esc(program.title) + '</h3>' +
      '<p>' + esc(program.overview) + '</p>' +
    '</div>';
  }

  function renderPending() {
    document.title = "You're Not Done Yet - ChoiceK9 Academy";
    root.innerHTML =
      '<section class="ak-post-hero">' +
        '<div class="ak-post-emoji">🐾</div>' +
        '<h1>You\'re Not Done Yet!</h1>' +
        '<p class="ak-lead">Your application is in — but there\'s one important step before training officially begins: your <strong>admissions consultation</strong>.</p>' +
      '</section>' +

      '<section class="ak-section"><div class="ak-narrow">' +
        (program ? '<div class="ak-center" style="margin-bottom:2rem;"><p class="ak-secondary-note">You applied for: <strong>' + esc(program.title) + '</strong></p></div>' : '') +
        '<h2 class="ak-section-title">Why We Start With a Consultation</h2>' +
        '<p class="ak-section-sub">ChoiceK9 Academy uses a science-based, individualized approach. Admissions makes sure your dog is matched to the right pathway and set up to succeed — not squeezed into a one-size-fits-all program.</p>' +
        '<div class="ak-info-grid">' +
          '<div class="ak-info-card"><h3>🔍 The Right Fit</h3><p>We get to know your dog\'s current skills, temperament, and goals so we can place them in the pathway that truly fits.</p></div>' +
          '<div class="ak-info-card"><h3>🧪 Science-Based Placement</h3><p>Placement is grounded in behavior science. Meeting first lets us build a plan around how your dog actually learns.</p></div>' +
          '<div class="ak-info-card"><h3>🐕 Readiness Evaluation</h3><p>Not every dog is immediately ready for a full pathway — and that\'s completely okay. We\'ll find the best starting point.</p></div>' +
          '<div class="ak-info-card"><h3>🤝 Basic Training Available</h3><p>If your pup needs a little prep first, basic training services remain available to bridge the gap before enrollment.</p></div>' +
        '</div>' +
        '<p class="ak-future-note">The consultation is how we set your dog up for real, lasting success — it\'s the foundation the whole program is built on.</p>' +
      '</div></section>' +

      timelineBand;
  }

  function renderWelcome() {
    document.title = 'Welcome to ChoiceK9 Academy';
    var heroLead = program
      ? 'I\'m so excited to have you as part of this journey — welcome to the <strong>' + esc(program.title) + '</strong> ' + (program.type === 'lifestyle' ? 'pathway' : 'program') + '!'
      : 'I\'m so excited to have you and your pup as part of this journey!';

    root.innerHTML =
      '<section class="ak-post-hero">' +
        '<div class="ak-post-emoji">🎓</div>' +
        '<h1>Welcome to ChoiceK9 Academy!</h1>' +
        '<p class="ak-lead">' + heroLead + '</p>' +
      '</section>' +

      '<section class="ak-section"><div class="ak-narrow">' +
        '<div class="ak-video-wrap">' +
          '<div class="ak-video-placeholder" style="background-image:linear-gradient(rgba(28,24,21,0.55),rgba(28,24,21,0.75)), url(\'assets/people/Kristina.jpg\'); background-size:cover; background-position:center;">' +
            '<span class="ak-play">▶</span>' +
            '<h3 style="color:var(--color-cream);">A Welcome Video From Kristina</h3>' +
            '<p>Your personal welcome video is on its way. Kristina will walk you through everything you need to know to get started.</p>' +
          '</div>' +
        '</div>' +
        '<p class="ak-center ak-secondary-note" style="margin-top:1.5rem;">In your welcome video, Kristina covers your <strong>program overview</strong>, <strong>curriculum structure</strong>, <strong>expected training progression</strong>, the <strong>benefits of the program</strong>, and exactly <strong>what happens next</strong>.</p>' +
      '</div></section>' +

      '<section class="ak-section ak-section-alt"><div class="ak-narrow">' +
        '<h2 class="ak-section-title">Your Journey Ahead</h2>' +
        (program
          ? '<p class="ak-section-sub">Here\'s a look at the ' + esc(program.title) + ' ' + (program.type === 'lifestyle' ? 'pathway' : 'program') + ' you enrolled in.</p>' + planSummary() +
            '<div class="ak-info-grid" style="margin-top:2rem;">' +
              '<div class="ak-info-card"><h3>📚 Curriculum</h3><p>' + program.courseCount + ' courses · ' + program.requiredCredits + ' credits toward graduation. We\'ll sequence them to match your dog\'s pace.</p></div>' +
              '<div class="ak-info-card"><h3>🎯 Expected Outcome</h3><p>' + esc(program.outcome) + '</p></div>' +
              '<div class="ak-info-card"><h3>🏅 Graduation</h3><p>Finish strong and your dog earns an official certificate and a custom "' + esc(program.title) + (program.type === 'lifestyle' ? ' Graduate' : ' Specialist') + '" bandanna.</p></div>' +
            '</div>'
          : '<p class="ak-section-sub">We\'ll tailor your dog\'s curriculum, pace, and milestones to fit your goals — and celebrate graduation with an official certificate and custom bandanna.</p>') +
      '</div></section>' +

      timelineBand;
  }

  if (status === 'welcome') renderWelcome();
  else renderPending();
})();
