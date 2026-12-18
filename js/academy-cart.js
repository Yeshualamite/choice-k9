/**
 * ChoiceK9 Academy — Cart & Local Storage Engine
 * -------------------------------------------------------------
 * No backend (MVP). Everything the owner selects lives in
 * localStorage so the cart, chosen pathway, course selections and
 * quiz results persist across pages and reloads.
 *
 * Depends on window.CK9 (academy-data.js) being loaded first.
 * Publishes window.CK9Cart.
 */
(function (global) {
  'use strict';

  var DATA = global.CK9;
  var KEY_CART = 'ck9_cart';
  var KEY_QUIZ = 'ck9_quiz';
  var KEY_ENROLL = 'ck9_last_enrollment';

  /* ---------- low-level storage ---------- */
  function readJSON(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---------- cart state ---------- */

  // A cart line is only valid if it's an individual course section that still
  // exists in the current catalog. This rejects stale data from older cart
  // schemas (e.g. pathway "bundle" line-items) and programs/sections that have
  // since been removed — which otherwise inflate the totals even though they
  // never render in the (course-only) selection list.
  function isValidItem(i) {
    if (!i || i.kind !== 'course' || !i.code) return false;
    if (!DATA || !DATA.getCourse(i.code)) return false;
    if (i.sectionId && DATA.getSection && !DATA.getSection(i.sectionId)) return false;
    return true;
  }

  function getItems() {
    var items = readJSON(KEY_CART, []);
    if (!Array.isArray(items)) return [];
    return items.filter(isValidItem);
  }

  // One-time cleanup: rewrite storage without any invalid/stale lines so the
  // persisted cart matches what the UI shows. Runs as soon as the module loads.
  function migrateCart() {
    var raw = readJSON(KEY_CART, []);
    if (!Array.isArray(raw)) { writeJSON(KEY_CART, []); return; }
    var clean = raw.filter(isValidItem);
    if (clean.length !== raw.length) writeJSON(KEY_CART, clean);
  }

  function setItems(items) {
    writeJSON(KEY_CART, items);
    notify();
  }

  function notify() {
    if (typeof global.CustomEvent === 'function' && global.document) {
      global.document.dispatchEvent(new CustomEvent('ck9-cart-change', {
        detail: totals()
      }));
    }
  }

  function uidForSection(sectionId) { return 'C:' + sectionId; }

  function has(uid) {
    return getItems().some(function (i) { return i.uid === uid; });
  }
  function hasCourse(code) {
    return getItems().some(function (i) { return i.kind === 'course' && i.code === code; });
  }
  // A "pathway" is now simply every course of a program being present —
  // there are no bundle line items, only individual, removable classes.
  function hasPathway(programId) {
    var program = DATA.getProgram(programId);
    if (!program) return false;
    return program.courses.every(function (c) { return hasCourse(c.code); });
  }

  /* ---------- mutations ---------- */

  // Build a cart line for a course section.
  function sectionLine(section) {
    var course = DATA.getCourse(section.courseCode);
    return {
      uid: uidForSection(section.id),
      kind: 'course',
      sectionId: section.id,
      section: section.section,
      code: section.courseCode,
      name: section.courseName,
      credits: section.credits,
      mode: section.mode,
      quarter: section.quarter,
      cost: section.cost,
      programId: section.programId,
      programTitle: course ? course.programTitle : ''
    };
  }

  // Add every course of a program as individual, removable classes (the
  // first/default section of each). Already-chosen sections are preserved,
  // so a custom pick of one course isn't overwritten by the bundle add.
  function addPathway(programId) {
    var program = DATA.getProgram(programId);
    if (!program) return { ok: false, reason: 'unknown-program' };

    var items = getItems();
    var added = 0;
    program.courses.forEach(function (course) {
      var already = items.some(function (i) { return i.kind === 'course' && i.code === course.code; });
      if (already) return;
      var section = course.sections[0];
      if (!section) return;
      items.push(sectionLine(section));
      added++;
    });
    setItems(items);
    return { ok: true, added: added };
  }

  // Add a specific course section. Only one section per course is kept —
  // adding a second section of the same course replaces the first.
  function addSection(sectionId) {
    var section = DATA.getSection(sectionId);
    if (!section) return { ok: false, reason: 'unknown-section' };

    var items = getItems().filter(function (i) {
      // drop any existing section of the same course
      return !(i.kind === 'course' && i.code === section.courseCode);
    });

    items.push(sectionLine(section));
    setItems(items);
    return { ok: true };
  }

  // Remove every course of a program from the cart.
  function removePathway(programId) {
    var program = DATA.getProgram(programId);
    if (!program) return;
    var codes = {};
    program.courses.forEach(function (c) { codes[c.code] = true; });
    var items = getItems().filter(function (i) {
      return !(i.kind === 'course' && codes[i.code]);
    });
    setItems(items);
  }

  function removeItem(uid) {
    var items = getItems().filter(function (i) { return i.uid !== uid; });
    setItems(items);
    return items;
  }

  function clear() {
    setItems([]);
  }

  /* ---------- calculations ---------- */
  function totals() {
    var items = getItems();
    var credits = 0, cost = 0;
    items.forEach(function (i) {
      credits += (i.credits || 0);
      cost += (i.cost || 0);
    });
    return { credits: credits, cost: cost, itemCount: items.length };
  }

  // Per-quarter credit tally (individual course sections only — pathway
  // bundles are scheduled across quarters during the consultation).
  function creditsByQuarter() {
    var map = {};
    DATA.CONFIG.quarters.forEach(function (q) { map[q] = 0; });
    getItems().forEach(function (i) {
      if (i.kind === 'course' && i.quarter) {
        map[i.quarter] = (map[i.quarter] || 0) + (i.credits || 0);
      }
    });
    return map;
  }

  function creditsInQuarter(quarter) {
    return creditsByQuarter()[quarter] || 0;
  }

  // Would adding `addCredits` to `quarter` exceed the max per-quarter load?
  function wouldExceedQuarter(quarter, addCredits) {
    return (creditsInQuarter(quarter) + addCredits) > DATA.CONFIG.maxCreditsPerQuarter;
  }

  // Quarters currently over the maximum allowed load.
  function quarterWarnings() {
    var map = creditsByQuarter();
    var max = DATA.CONFIG.maxCreditsPerQuarter;
    return Object.keys(map).filter(function (q) { return map[q] > max; })
      .map(function (q) { return { quarter: q, credits: map[q], max: max }; });
  }

  // Group cart courses by their program, flagging groups that make up a
  // complete pathway. Used by the enrollment review to show that paired
  // classes belong together without ever bundling them into one line.
  function groupByProgram() {
    var items = getItems().filter(function (i) { return i.kind === 'course'; });
    var order = [];
    var byId = {};
    items.forEach(function (i) {
      if (!byId[i.programId]) { byId[i.programId] = []; order.push(i.programId); }
      byId[i.programId].push(i);
    });
    return order.map(function (pid) {
      var program = DATA.getProgram(pid);
      var groupItems = byId[pid];
      var credits = 0, cost = 0;
      groupItems.forEach(function (i) { credits += (i.credits || 0); cost += (i.cost || 0); });
      var complete = !!program && program.courses.every(function (c) {
        return groupItems.some(function (i) { return i.code === c.code; });
      });
      return {
        programId: pid,
        program: program,
        title: program ? program.title : (groupItems[0] && groupItems[0].programTitle) || pid,
        type: program ? program.type : '',
        items: groupItems,
        credits: credits,
        cost: cost,
        complete: complete
      };
    });
  }

  function completedPathwayIds() {
    return groupByProgram().filter(function (g) { return g.complete; }).map(function (g) { return g.programId; });
  }

  /* ---------- quiz result persistence ---------- */
  function saveQuiz(result) { writeJSON(KEY_QUIZ, result); }
  function getQuiz() { return readJSON(KEY_QUIZ, null); }

  /* ---------- last enrollment summary (for post-submission page) ---------- */
  function saveEnrollment(summary) { writeJSON(KEY_ENROLL, summary); }
  function getEnrollment() { return readJSON(KEY_ENROLL, null); }

  global.CK9Cart = {
    getItems: getItems,
    addPathway: addPathway,
    addSection: addSection,
    removeItem: removeItem,
    removePathway: removePathway,
    clear: clear,
    has: has,
    hasPathway: hasPathway,
    hasCourse: hasCourse,
    groupByProgram: groupByProgram,
    completedPathwayIds: completedPathwayIds,
    totals: totals,
    creditsByQuarter: creditsByQuarter,
    creditsInQuarter: creditsInQuarter,
    wouldExceedQuarter: wouldExceedQuarter,
    quarterWarnings: quarterWarnings,
    saveQuiz: saveQuiz,
    getQuiz: getQuiz,
    saveEnrollment: saveEnrollment,
    getEnrollment: getEnrollment
  };

  // Clean any stale/legacy lines out of persisted storage on load.
  migrateCart();

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.CK9Cart;
  }
})(typeof window !== 'undefined' ? window : this);
