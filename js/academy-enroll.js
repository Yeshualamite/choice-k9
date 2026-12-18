/**
 * ChoiceK9 Academy — Enrollment Review page
 * Renders the cart, validates student info, branches on the enrollment
 * code, emails the submission via Web3Forms, and redirects to the right
 * post-submission landing page.
 */
(function () {
  'use strict';

  var DATA = window.CK9;
  var CART = window.CK9Cart;
  var UI = window.CK9UI;
  var esc = (UI && UI.escapeHtml) || function (s) { return s; };
  if (!DATA || !CART) return;

  var CFG = DATA.CONFIG;
  var form = document.getElementById('enroll-form');
  var cartListEl = document.querySelector('[data-cart-list]');
  var costEl = document.querySelector('[data-cost-summary]');
  var quarterWarnEl = document.querySelector('[data-quarter-warn]');
  var codeInput = document.getElementById('enrollmentCode');
  var noCodeCheck = document.getElementById('noCode');
  var codeError = document.querySelector('[data-code-error]');
  var codeValid = document.querySelector('[data-code-valid]');
  var submitBtn = document.getElementById('enrollSubmit');
  var money = DATA.formatMoney;

  /* ---------------- Cart rendering ---------------- */
  function typeLabelFor(type) {
    if (type === 'lifestyle') return 'Lifestyle Pathway';
    if (type === 'job') return 'Career Path';
    return 'Skill Set';
  }

  function courseItem(item) {
    return '' +
      '<div class="ak-cart-item is-course" data-uid="' + esc(item.uid) + '">' +
        '<div>' +
          '<h3>' + esc(item.code) + '-' + esc(item.section) + ' · ' + esc(item.name) + '</h3>' +
          '<div class="ak-cart-meta">' + esc(item.programTitle) + ' · ' + item.credits + ' credits</div>' +
          '<div class="ak-chip-row">' +
            '<span class="ak-chip ak-chip-quarter">' + esc(item.quarter) + '</span>' +
            '<span class="ak-chip ak-chip-mode">' + esc(item.mode) + '</span>' +
            '<span class="ak-chip ak-chip-credits">' + item.credits + ' cr</span>' +
          '</div>' +
        '</div>' +
        '<div class="ak-cart-cost">' + money(item.cost) + '</div>' +
        '<button type="button" class="ak-cart-remove" data-remove="' + esc(item.uid) + '">Remove</button>' +
      '</div>';
  }

  function groupBlock(group) {
    var head = '' +
      '<div class="ak-cart-group-head">' +
        '<div>' +
          (group.complete
            ? '<span class="ak-pathway-badge">✓ Complete ' + esc(typeLabelFor(group.type)) + '</span>'
            : '<span class="ak-cart-group-kicker">' + esc(typeLabelFor(group.type)) + '</span>') +
          '<h3>' + esc(group.title) + (group.complete ? '' : ' <span class="ak-cart-group-note">· ' + group.items.length + ' of ' + (group.program ? group.program.courses.length : group.items.length) + ' classes</span>') + '</h3>' +
        '</div>' +
        '<div class="ak-cart-group-actions">' +
          '<span class="ak-cart-cost">' + money(group.cost) + '</span>' +
          (group.items.length > 1
            ? '<button type="button" class="ak-cart-remove" data-remove-pathway="' + esc(group.programId) + '">Remove all</button>'
            : '') +
        '</div>' +
      '</div>';
    return '<div class="ak-cart-group' + (group.complete ? ' is-complete' : '') + '">' +
      head +
      '<div class="ak-cart-list">' + group.items.map(courseItem).join('') + '</div>' +
    '</div>';
  }

  function renderCart() {
    var items = CART.getItems();

    if (!items.length) {
      cartListEl.innerHTML =
        '<div class="ak-empty">' +
          '<p style="font-size:1.15rem;margin-bottom:1rem;">Your cart is empty.</p>' +
          '<div class="ak-btn-row">' +
            '<a class="btn btn-primary" href="lifestyles.html">Browse Lifestyles</a>' +
            '<a class="btn btn-ghost" href="catalog.html">Browse Course Catalog</a>' +
          '</div>' +
        '</div>';
      costEl.innerHTML = '';
      quarterWarnEl.innerHTML = '';
      setFormEnabled(false);
      return;
    }

    setFormEnabled(true);
    cartListEl.innerHTML = CART.groupByProgram().map(groupBlock).join('');

    var t = CART.totals();
    costEl.innerHTML =
      '<div class="ak-cost-row"><span>Items</span><span>' + t.itemCount + '</span></div>' +
      '<div class="ak-cost-row"><span>Total credits</span><span>' + t.credits + '</span></div>' +
      '<div class="ak-cost-row ak-cost-total"><span>Total package cost</span><span class="ak-cost-amount">' + money(t.cost) + '</span></div>';

    renderQuarterWarnings();
    bindRemoveButtons();
  }

  function renderQuarterWarnings() {
    var warns = CART.quarterWarnings();
    if (!warns.length) { quarterWarnEl.innerHTML = ''; return; }
    quarterWarnEl.innerHTML = warns.map(function (w) {
      return '<div class="ak-quarter-warn">⚠ ' + esc(w.quarter) + ' has ' + w.credits +
        ' credits selected — the maximum is ' + w.max + ' per quarter. You can still submit; we\'ll help rebalance your schedule at the consultation.</div>';
    }).join('');
  }

  function bindRemoveButtons() {
    Array.prototype.forEach.call(cartListEl.querySelectorAll('[data-remove]'), function (btn) {
      btn.addEventListener('click', function () {
        CART.removeItem(btn.getAttribute('data-remove'));
        renderCart();
      });
    });
    Array.prototype.forEach.call(cartListEl.querySelectorAll('[data-remove-pathway]'), function (btn) {
      btn.addEventListener('click', function () {
        CART.removePathway(btn.getAttribute('data-remove-pathway'));
        renderCart();
      });
    });
  }

  function setFormEnabled(enabled) {
    submitBtn.disabled = !enabled;
    submitBtn.style.opacity = enabled ? '' : '0.5';
    submitBtn.style.cursor = enabled ? '' : 'not-allowed';
  }

  /* ---------------- Field validation ---------------- */
  function showError(input, message) {
    var group = input.closest('.form-group');
    if (!group) return;
    group.classList.add('error');
    input.classList.add('error');
    input.classList.remove('valid');
    input.setAttribute('aria-invalid', 'true');
    var el = group.querySelector('.error-message');
    if (!el) {
      el = document.createElement('span');
      el.className = 'error-message';
      el.setAttribute('role', 'alert');
      group.appendChild(el);
    }
    el.textContent = message;
  }

  function clearError(input) {
    var group = input.closest('.form-group');
    if (!group) return;
    group.classList.remove('error');
    input.classList.remove('error');
    input.removeAttribute('aria-invalid');
    var el = group.querySelector('.error-message');
    if (el) el.remove();
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateInfo() {
    var ok = true;
    var name = document.getElementById('ownerName');
    var email = document.getElementById('ownerEmail');
    if (!name.value.trim()) { showError(name, 'Please enter your name'); ok = false; }
    else { clearError(name); name.classList.add('valid'); }
    if (!email.value.trim()) { showError(email, 'Email is required'); ok = false; }
    else if (!EMAIL_RE.test(email.value.trim())) { showError(email, 'Please enter a valid email address'); ok = false; }
    else { clearError(email); email.classList.add('valid'); }
    return ok;
  }

  /* ---------------- Enrollment code UX ---------------- */
  function hideCodeMessages() {
    codeError.classList.remove('is-visible');
    codeValid.classList.remove('is-visible');
  }

  // Live feedback as the owner types / toggles the checkbox.
  function refreshCodeState() {
    if (noCodeCheck.checked) {
      codeInput.value = '';
      codeInput.setAttribute('disabled', 'disabled');
      hideCodeMessages();
      return;
    }
    codeInput.removeAttribute('disabled');
    var v = codeInput.value.trim().toLowerCase();
    if (!v) { hideCodeMessages(); return; }
    if (v === CFG.validEnrollmentCode) {
      codeValid.classList.add('is-visible');
      codeError.classList.remove('is-visible');
    } else {
      // Don't nag mid-typing; only show the error on blur/submit.
      codeValid.classList.remove('is-visible');
    }
  }

  noCodeCheck.addEventListener('change', refreshCodeState);
  codeInput.addEventListener('input', refreshCodeState);
  codeInput.addEventListener('blur', function () {
    if (noCodeCheck.checked) return;
    var v = codeInput.value.trim().toLowerCase();
    if (v && v !== CFG.validEnrollmentCode) codeError.classList.add('is-visible');
  });

  // Returns { proceed, validCode } or { proceed:false } when blocked.
  function resolveCode() {
    if (noCodeCheck.checked) return { proceed: true, validCode: false };
    var v = codeInput.value.trim().toLowerCase();
    if (!v) {
      formMessage('Please enter your enrollment code, or check “I don\'t have one yet.”', 'error');
      codeInput.focus();
      return { proceed: false };
    }
    if (v !== CFG.validEnrollmentCode) {
      codeError.classList.add('is-visible');
      codeValid.classList.remove('is-visible');
      codeInput.focus();
      return { proceed: false };
    }
    return { proceed: true, validCode: true };
  }

  /* ---------------- Email summary ---------------- */
  function buildSelectionsText(items, totals) {
    var lines = [];
    lines.push('ENROLLMENT SELECTIONS');
    lines.push('Total: ' + totals.credits + ' credits — ' + money(totals.cost));
    lines.push('');

    var groups = CART.groupByProgram();
    groups.forEach(function (g) {
      var tag = g.complete ? 'COMPLETE ' + typeLabelFor(g.type).toUpperCase() : typeLabelFor(g.type);
      lines.push(g.title + ' (' + tag + ') — ' + g.credits + ' credits, ' + money(g.cost));
      g.items.forEach(function (c) {
        lines.push('  • ' + c.code + '-' + c.section + ' ' + c.name + ' — ' + c.credits + ' cr, ' + c.mode + ', ' + c.quarter + ', ' + money(c.cost));
      });
      lines.push('');
    });
    return lines.join('\n');
  }

  function primaryProgram(items) {
    // Prefer a complete pathway; otherwise the program of the first class.
    var groups = CART.groupByProgram();
    var complete = groups.filter(function (g) { return g.complete; });
    var pick = complete[0] || groups[0];
    if (pick) return { id: pick.programId, title: pick.title };
    return null;
  }

  /* ---------------- Submit ---------------- */
  function formMessage(msg, type) {
    var el = document.getElementById('form-message');
    if (!el) return;
    el.textContent = msg;
    el.className = 'form-message ' + type;
    el.style.display = 'block';
    if (type === 'error') setTimeout(function () { el.style.display = 'none'; }, 6000);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var items = CART.getItems();
    if (!items.length) {
      formMessage('Add a pathway or classes before enrolling.', 'error');
      return;
    }
    if (!validateInfo()) {
      formMessage('Please complete the required fields above.', 'error');
      var firstErr = form.querySelector('.error input, .error textarea');
      if (firstErr) firstErr.focus();
      return;
    }
    var code = resolveCode();
    if (!code.proceed) return;

    var totals = CART.totals();
    var name = document.getElementById('ownerName').value.trim();
    var email = document.getElementById('ownerEmail').value.trim();
    var phone = document.getElementById('ownerPhone').value.trim();
    var comment = document.getElementById('ownerComment').value.trim();
    var primary = primaryProgram(items);

    var fd = new FormData();
    fd.append('access_key', CFG.web3formsKey);
    fd.append('subject', 'New ChoiceK9 Academy Enrollment — ' + name);
    fd.append('from_name', 'ChoiceK9 Academy Enrollment');
    fd.append('name', name);
    fd.append('email', email);
    fd.append('phone', phone || '(not provided)');
    fd.append('comment', comment || '(none)');
    fd.append('enrollment_code_status', code.validCode ? 'VALID enrollment code provided' : 'No code — admissions consultation requested');
    fd.append('primary_pathway', primary ? primary.title : '(none)');
    fd.append('selections', buildSelectionsText(items, totals));
    fd.append('botcheck', '');

    submitBtn.disabled = true;
    var originalLabel = submitBtn.textContent;
    submitBtn.textContent = 'Submitting…';

    fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && data.success) {
          // Persist a summary so the post-submission page can personalize.
          CART.saveEnrollment({
            name: name,
            validCode: code.validCode,
            primary: primary,
            totals: totals,
            items: items,
            date: new Date().toISOString()
          });
          CART.clear();
          var status = code.validCode ? 'welcome' : 'pending';
          var title = code.validCode ? 'You\'re Enrolled! 🎉' : 'Application Received 🐾';
          var msg = code.validCode
            ? 'Thank you for enrolling. I\'m excited to begin this training journey with you and will contact you soon with course details and next steps.'
            : 'Thank you for applying to ChoiceK9 Academy. I\'ll review your submission and contact you to schedule an admissions consultation.';
          showSuccess(title, msg, 'enrolled.html?status=' + status);
        } else {
          formMessage('Something went wrong submitting your enrollment. Please try again or email training@choicek9.com.', 'error');
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
        }
      })
      .catch(function () {
        formMessage('Couldn\'t reach the server. Please check your connection and try again, or email training@choicek9.com.', 'error');
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      });
  });

  /* ---------------- Success popup + redirect ---------------- */
  function showSuccess(title, message, redirectUrl) {
    var popup = document.getElementById('form-popup');
    var icon = document.getElementById('popup-icon');
    var titleEl = document.getElementById('popup-title');
    var msgEl = document.getElementById('popup-message');
    var closeBtn = document.getElementById('popup-close');

    icon.className = 'form-popup-icon success';
    icon.textContent = '✓';
    titleEl.textContent = title;
    msgEl.textContent = message;
    closeBtn.textContent = 'Continue';
    popup.className = 'form-popup success-popup';
    popup.removeAttribute('aria-hidden');
    requestAnimationFrame(function () { popup.classList.add('is-visible'); });

    function go() { window.location.href = redirectUrl; }
    closeBtn.addEventListener('click', go);
    // Fallback auto-redirect so the owner always lands on the next page.
    setTimeout(go, 4500);
    closeBtn.focus();
  }

  /* ---------------- init ---------------- */
  renderCart();
  document.addEventListener('ck9-cart-change', renderCart);
})();
