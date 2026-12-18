/**
 * ChoiceK9 Academy — Lifestyle Match Quiz
 * 20 weighted questions -> primary + secondary lifestyle match + a
 * confidence score. Saves the result to localStorage and links to the
 * recommended pathway.
 */
(function () {
  'use strict';

  var DATA = window.CK9;
  var CART = window.CK9Cart;
  var UI = window.CK9UI;
  var esc = (UI && UI.escapeHtml) || function (s) { return s; };
  var root = document.querySelector('[data-quiz-root]');
  if (!DATA || !root) return;

  // Lifestyle keys (quiz only recommends lifestyles).
  // a=adventure f=family c=companion h=house w=working s=service p=performance
  var QUESTIONS = [
    { cat: 'Activity Level', q: 'How would you describe your typical activity level?', opts: [
      { t: 'Always on the go — hiking, running, exploring', s: { a: 3, p: 1 } },
      { t: 'Active around town and the neighborhood', s: { c: 2, f: 1 } },
      { t: 'Balanced — some activity, plenty of downtime', s: { c: 2, h: 1 } },
      { t: 'Low-key — I prefer relaxed days at home', s: { h: 3, c: 1 } }
    ]},
    { cat: 'Travel Frequency', q: 'How often do you travel or take trips with your dog?', opts: [
      { t: 'Frequently — road trips, campsites, new places', s: { a: 3 } },
      { t: 'Occasionally — the odd weekend away', s: { a: 1, c: 1, f: 1 } },
      { t: "Rarely — we're usually close to home", s: { h: 2, c: 1 } },
      { t: 'I travel for work, often without my dog', s: { h: 3 } }
    ]},
    { cat: 'Household', q: 'Which best describes your household?', opts: [
      { t: 'Busy home with kids', s: { f: 3 } },
      { t: 'Couple or roommates, frequent guests', s: { f: 2, c: 1 } },
      { t: 'Just me (and my dog)', s: { c: 2, h: 1 } },
      { t: 'Multi-pet or multi-generational home', s: { f: 2, w: 1 } }
    ]},
    { cat: 'Children', q: 'Will your dog regularly be around young children?', opts: [
      { t: 'Yes, daily', s: { f: 3 } },
      { t: 'Sometimes — visiting kids', s: { f: 2 } },
      { t: 'Rarely', s: { c: 1, a: 1 } },
      { t: 'No', s: { c: 1, h: 1 } }
    ]},
    { cat: 'Home Environment', q: "What's your living situation?", opts: [
      { t: 'Apartment or condo', s: { h: 3, c: 1 } },
      { t: 'House in town with a yard', s: { f: 2, c: 1 } },
      { t: 'Rural property or acreage', s: { w: 3, a: 1 } },
      { t: 'Farm with livestock', s: { w: 3 } }
    ]},
    { cat: 'Work Schedule', q: 'What does your work schedule look like?', opts: [
      { t: 'I work from home most days', s: { c: 3 } },
      { t: "I'm out of the house 8+ hours", s: { h: 3 } },
      { t: 'Variable / shift work', s: { h: 1, c: 1 } },
      { t: "I'd love my dog working alongside me", s: { w: 2, s: 1 } }
    ]},
    { cat: 'Outdoor Recreation', q: 'Pick your ideal weekend:', opts: [
      { t: 'Trailhead at sunrise, lake by noon', s: { a: 3 } },
      { t: 'Backyard BBQ with friends and family', s: { f: 2, c: 1 } },
      { t: 'Cozy at home with a good book', s: { h: 2, c: 1 } },
      { t: 'A training session or dog-sport event', s: { p: 3 } }
    ]},
    { cat: 'Outdoor Recreation', q: 'How do you feel about water and rugged terrain?', opts: [
      { t: 'Love it — paddleboard, kayak, swim', s: { a: 3 } },
      { t: 'Enjoy a casual hike now and then', s: { a: 1, c: 1 } },
      { t: 'Prefer to keep things mellow', s: { c: 1, h: 1 } },
      { t: 'I want a dog bombproof in any environment', s: { s: 2, a: 1 } }
    ]},
    { cat: 'Social Activity', q: 'How social is your lifestyle?', opts: [
      { t: 'Very — cafés, patios, events, errands together', s: { c: 2, f: 1 } },
      { t: 'Host-focused — lots of guests at home', s: { f: 3 } },
      { t: 'I want a dog welcome anywhere in public', s: { s: 3, c: 1 } },
      { t: 'Mostly homebodies', s: { h: 2 } }
    ]},
    { cat: 'Desired Responsibilities', q: 'What job would you love your dog to have?', opts: [
      { t: 'Adventure buddy', s: { a: 3 } },
      { t: 'Helpful around the house', s: { h: 2, w: 1 } },
      { t: 'Calm companion / emotional support', s: { c: 3 } },
      { t: 'Trained tasks / assistance work', s: { s: 3 } }
    ]},
    { cat: 'Training Goals', q: "What's your biggest training priority?", opts: [
      { t: 'Rock-solid recall and off-leash freedom', s: { a: 2, w: 1 } },
      { t: 'Great manners with people and kids', s: { f: 3 } },
      { t: 'Calm, settled, and easy to live with', s: { c: 2, h: 1 } },
      { t: 'Precision and advanced skills', s: { p: 3 } }
    ]},
    { cat: 'Activity Level', q: 'What energy level fits you best?', opts: [
      { t: 'High drive — give us a challenge', s: { p: 2, w: 1, a: 1 } },
      { t: 'Moderate and adaptable', s: { f: 1, c: 1 } },
      { t: 'Mellow and low-maintenance', s: { h: 2, c: 1 } },
      { t: 'Focused and task-driven', s: { s: 2, w: 1 } }
    ]},
    { cat: 'Social Activity', q: 'How important is taking your dog into stores and restaurants?', opts: [
      { t: 'Essential — everywhere I go', s: { s: 3, c: 1 } },
      { t: 'Nice for cafés and patios', s: { c: 2 } },
      { t: 'Occasionally', s: { f: 1, a: 1 } },
      { t: 'Not important', s: { h: 2, w: 1 } }
    ]},
    { cat: 'Work Schedule', q: 'How much time will your dog spend alone?', opts: [
      { t: 'Several hours daily', s: { h: 3 } },
      { t: 'A few hours here and there', s: { c: 1, f: 1 } },
      { t: "Rarely — we're together most of the time", s: { c: 2, a: 1 } },
      { t: 'My dog comes to work with me', s: { w: 2, s: 1 } }
    ]},
    { cat: 'Training Goals', q: 'Any interest in dog sports, shows, or competition?', opts: [
      { t: "Absolutely — that's the goal", s: { p: 3 } },
      { t: 'Curious, might try it', s: { p: 1, a: 1 } },
      { t: 'Not really', s: { c: 1, f: 1 } },
      { t: "I'd rather focus on real-world jobs", s: { w: 2, s: 1 } }
    ]},
    { cat: 'Home Environment', q: 'Do you have land or animals your dog might help manage?', opts: [
      { t: 'Yes — acreage and/or livestock', s: { w: 3 } },
      { t: 'A big yard', s: { f: 1, a: 1 } },
      { t: 'Small yard or shared space', s: { h: 1, c: 1 } },
      { t: 'No land', s: { c: 1, h: 1 } }
    ]},
    { cat: 'Household', q: 'How often do people come over?', opts: [
      { t: 'Constantly — we love hosting', s: { f: 3 } },
      { t: 'Regularly', s: { f: 2, c: 1 } },
      { t: 'Occasionally', s: { c: 1 } },
      { t: 'Rarely', s: { h: 1, w: 1 } }
    ]},
    { cat: 'Desired Responsibilities', q: 'What matters most in your bond with your dog?', opts: [
      { t: 'A steady emotional connection and presence', s: { c: 3 } },
      { t: 'A fun, active partner in crime', s: { a: 2, p: 1 } },
      { t: 'A trustworthy helper for daily life', s: { s: 2, h: 1 } },
      { t: 'A well-rounded family member', s: { f: 3 } }
    ]},
    { cat: 'Outdoor Recreation', q: 'How varied are the environments your dog will face?', opts: [
      { t: 'Wild and unpredictable — trails, water, towns', s: { a: 3 } },
      { t: 'Busy public spaces and crowds', s: { s: 2, c: 1 } },
      { t: 'Mostly home and neighborhood', s: { h: 2, f: 1 } },
      { t: 'Working environments or a farm', s: { w: 3 } }
    ]},
    { cat: 'Training Goals', q: 'Finish this: “My ideal dog is…”', opts: [
      { t: '…ready for any adventure.', s: { a: 3 } },
      { t: '…the heart of our family.', s: { f: 3 } },
      { t: '…my calm everyday shadow.', s: { c: 3 } },
      { t: '…a capable, reliable working partner.', s: { w: 2, s: 1, p: 1 } }
    ]}
  ];

  var KEY_TO_ID = { a: 'adventure', f: 'family', c: 'companion', h: 'house', w: 'working', s: 'service', p: 'performance' };

  var answers = new Array(QUESTIONS.length).fill(null); // option index per question
  var current = 0;

  /* ---------------- Scoring ---------------- */
  function score() {
    var totals = { a: 0, f: 0, c: 0, h: 0, w: 0, s: 0, p: 0 };
    answers.forEach(function (optIdx, qi) {
      if (optIdx == null) return;
      var s = QUESTIONS[qi].opts[optIdx].s;
      Object.keys(s).forEach(function (k) { totals[k] += s[k]; });
    });
    var ranked = Object.keys(totals).map(function (k) { return { key: k, id: KEY_TO_ID[k], score: totals[k] }; })
      .sort(function (a, b) { return b.score - a.score; });
    var primary = ranked[0];
    var secondary = ranked[1];
    var raw = primary.score > 0 ? primary.score / (primary.score + secondary.score) : 0.5;
    var confidence = Math.round(Math.max(0.55, Math.min(0.99, raw)) * 100);
    return { ranked: ranked, primary: primary, secondary: secondary, confidence: confidence, totals: totals };
  }

  /* ---------------- Render: question ---------------- */
  function renderQuestion() {
    var q = QUESTIONS[current];
    var pct = Math.round((current) / QUESTIONS.length * 100);
    var html =
      '<div class="ak-progress">' +
        '<div class="ak-progress-meta"><span>Question ' + (current + 1) + ' of ' + QUESTIONS.length + '</span><span>' + pct + '% complete</span></div>' +
        '<div class="ak-progress-track"><div class="ak-progress-fill" style="width:' + pct + '%"></div></div>' +
      '</div>' +
      '<div class="ak-question-card">' +
        '<div class="ak-q-cat">' + esc(q.cat) + '</div>' +
        '<h2 class="ak-q-text">' + esc(q.q) + '</h2>' +
        '<div class="ak-options">' +
          q.opts.map(function (o, i) {
            var sel = answers[current] === i ? ' selected' : '';
            return '<button type="button" class="ak-option' + sel + '" data-opt="' + i + '">' +
              '<span class="ak-opt-marker">' + (answers[current] === i ? '✓' : String.fromCharCode(65 + i)) + '</span>' +
              '<span>' + esc(o.t) + '</span>' +
            '</button>';
          }).join('') +
        '</div>' +
        '<div class="ak-quiz-nav">' +
          '<button type="button" class="ak-quiz-back" data-back ' + (current === 0 ? 'disabled' : '') + '>← Back</button>' +
          (current === QUESTIONS.length - 1
            ? '<button type="button" class="btn btn-primary" data-finish ' + (answers[current] == null ? 'disabled' : '') + '>See My Match →</button>'
            : '<span class="ak-secondary-note" style="margin:0;">Pick one to continue</span>') +
        '</div>' +
      '</div>';
    root.innerHTML = html;

    Array.prototype.forEach.call(root.querySelectorAll('[data-opt]'), function (btn) {
      btn.addEventListener('click', function () {
        answers[current] = Number(btn.getAttribute('data-opt'));
        if (current < QUESTIONS.length - 1) {
          // brief highlight, then advance
          renderQuestion();
          setTimeout(next, 220);
        } else {
          renderQuestion(); // enables finish button + shows selection
        }
      });
    });
    var backBtn = root.querySelector('[data-back]');
    if (backBtn) backBtn.addEventListener('click', prev);
    var finishBtn = root.querySelector('[data-finish]');
    if (finishBtn) finishBtn.addEventListener('click', finish);
  }

  function next() { if (current < QUESTIONS.length - 1) { current++; renderQuestion(); } }
  function prev() { if (current > 0) { current--; renderQuestion(); } }

  /* ---------------- Render: results ---------------- */
  function finish() {
    if (answers[current] == null) return;
    var result = score();
    var primaryProgram = DATA.getProgram(result.primary.id);
    var secondaryProgram = DATA.getProgram(result.secondary.id);

    // Persist
    if (CART) CART.saveQuiz({
      primary: result.primary.id,
      secondary: result.secondary.id,
      confidence: result.confidence,
      totals: result.totals,
      date: new Date().toISOString()
    });

    var maxScore = result.primary.score || 1;
    var bars = result.ranked.map(function (r, idx) {
      var program = DATA.getProgram(r.id);
      var w = Math.round(r.score / maxScore * 100);
      var cls = idx === 0 ? '' : (idx === 1 ? ' secondary' : '');
      return '<div class="ak-result-bar-row">' +
        '<span>' + esc(program.title) + '</span>' +
        '<span class="ak-result-bar-track"><span class="ak-result-bar-fill' + cls + '" style="width:' + w + '%"></span></span>' +
        '<span>' + r.score + '</span>' +
      '</div>';
    }).join('');

    root.innerHTML =
      '<div class="ak-result-card">' +
        '<div class="ak-result-eyebrow">Your Best-Fit Pathway</div>' +
        '<h2 class="ak-result-primary">' + esc(primaryProgram.title) + '</h2>' +
        '<p style="color:var(--color-text-light);max-width:560px;margin:0 auto;">' + esc(primaryProgram.tagline) + '</p>' +
        '<p style="margin-top:1.5rem;"><span class="ak-confidence-ring">' + result.confidence + '%</span><br><span class="ak-secondary-note" style="margin:0;">match confidence</span></p>' +
        '<p class="ak-secondary-note">Your strong alternative: <strong>' + esc(secondaryProgram.title) + '</strong></p>' +
        '<div class="ak-result-bars">' + bars + '</div>' +
        '<div class="ak-result-actions">' +
          '<a class="btn btn-primary" href="program.html?id=' + esc(result.primary.id) + '">View ' + esc(primaryProgram.title) + '</a>' +
          '<button type="button" class="btn btn-secondary" data-enroll-primary>Enroll in ' + esc(primaryProgram.title) + '</button>' +
          '<a class="btn btn-ghost" href="program.html?id=' + esc(result.secondary.id) + '">See ' + esc(secondaryProgram.title) + '</a>' +
        '</div>' +
        '<p style="margin-top:1.5rem;"><button type="button" class="ak-quiz-back" data-retake>↻ Retake the quiz</button></p>' +
      '</div>';

    var enrollBtn = root.querySelector('[data-enroll-primary]');
    if (enrollBtn) enrollBtn.addEventListener('click', function () {
      if (CART) CART.addPathway(result.primary.id);
      window.location.href = 'enroll.html';
    });
    var retake = root.querySelector('[data-retake]');
    if (retake) retake.addEventListener('click', function () {
      answers = new Array(QUESTIONS.length).fill(null);
      current = 0;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------- init ---------------- */
  renderQuestion();
})();
