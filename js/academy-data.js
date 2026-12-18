/**
 * ChoiceK9 Academy — Central Data Module
 * -------------------------------------------------------------
 * Single source of truth for the Lifestyle & Skill Set training
 * platform: programs, courses, sections, pricing and academic rules.
 *
 * Plain browser script (no bundler) — everything is published on
 * window.CK9. A CommonJS export is included for unit testing.
 */
(function (global) {
  'use strict';

  /* ============================================================
     Academic configuration / business rules
     ============================================================ */
  var CONFIG = {
    // Credits are a measure of training commitment, NOT an exact timeline.
    // Total package cost is derived from credits so it always stays in sync.
    // Adjust this single value to re-price every program at once.
    pricePerCredit: 75,
    maxCreditsPerQuarter: 15,
    recommendedCreditsPerQuarter: 10,
    validEnrollmentCode: 'choicek9',
    quarters: ['Fall', 'Winter', 'Spring', 'Summer'],
    // Every course is offered in all three modes (no longer course-specific).
    modes: ['In-Person', 'Hybrid', 'Remote'],
    // Email delivery (reuses the site-wide Web3Forms inbox).
    web3formsKey: '98829059-fd09-4c07-9be9-a9ce285013a0',
    businessEmail: 'training@choicek9.com',
    contactPage: 'contact.html'
  };

  /* ============================================================
     Raw program definitions
     Each course only declares { code, name, credits }; sections,
     levels, cost and program links are derived below.
     ============================================================ */
  var LIFESTYLES = [
    {
      id: 'adventure',
      prefix: 'ADVN',
      title: 'Adventure Dog',
      tagline: 'Built for the trail, the water, and every wild place you wander.',
      overview: 'The Adventure Dog pathway builds a confident, off-leash-reliable trail partner who settles anywhere and travels well — ready for hikes, paddle days, campsites, and spontaneous road trips.',
      outcome: 'Graduates recall reliably off-leash, navigate trails and gear with ease, and settle calmly wherever the day takes you.',
      forOwnersWho: ['Hike', 'Camp', 'Travel frequently', 'Paddleboard', 'Kayak', 'Backpack', 'Explore the outdoors'],
      coreBehaviors: ['Reliable recall', 'Long-line skills', 'Trail manners', 'Off-leash reliability', 'Public adventure etiquette', 'Crate travel skills', 'Vehicle loading', 'Environmental confidence', 'Settle anywhere'],
      courses: [
        { code: 'ADVN101', name: 'Adventure Foundations', credits: 4 },
        { code: 'ADVN120', name: 'Trail Manners', credits: 3 },
        { code: 'ADVN201', name: 'Trail Recall', credits: 5 },
        { code: 'ADVN220', name: 'Outdoor Confidence', credits: 4 },
        { code: 'ADVN301', name: 'Off-Leash Reliability', credits: 6 },
        { code: 'ADVN350', name: 'Travel Readiness', credits: 4 },
        { code: 'ADVN401', name: 'Adventure Graduation Capstone', credits: 4 }
      ]
    },
    {
      id: 'family',
      prefix: 'FAML',
      title: 'Family Dog',
      tagline: 'A steady, gentle companion for a busy, joyful household.',
      overview: 'The Family Dog pathway shapes a gentle, well-mannered companion for busy households — steady with children, polite with guests, and easy to live with day to day.',
      outcome: 'Graduates greet visitors politely, play calmly around children, and respect household boundaries without constant management.',
      forOwnersWho: ['Have children', 'Host guests', 'Live active household lives', 'Want a well-rounded family companion'],
      coreBehaviors: ['Child manners', 'Visitor greetings', 'Household impulse control', 'Cooperative handling', 'Calm play', 'Household boundaries', 'Social skills'],
      courses: [
        { code: 'FAML101', name: 'Family Foundations', credits: 4 },
        { code: 'FAML120', name: 'Household Manners', credits: 3 },
        { code: 'FAML201', name: 'Visitor & Greeting Skills', credits: 5 },
        { code: 'FAML220', name: 'Calm Play & Impulse Control', credits: 4 },
        { code: 'FAML301', name: 'Child & Family Cooperation', credits: 6 },
        { code: 'FAML350', name: 'Social Confidence', credits: 4 },
        { code: 'FAML401', name: 'Family Dog Capstone', credits: 4 }
      ]
    },
    {
      id: 'companion',
      prefix: 'COMP',
      title: 'Companion Dog',
      tagline: 'Your calm, ever-present shadow through everyday life.',
      overview: 'The Companion Dog pathway develops a calm, deeply-bonded everyday partner who is content at your side — at home, on errands, and in cafés.',
      outcome: 'Graduates settle anywhere, stay engaged with you in public, and move through daily life with quiet confidence.',
      forOwnersWho: ['Want a calm daily companion', 'Work from home', 'Spend significant time together', 'Prioritize emotional connection'],
      coreBehaviors: ['Attention skills', 'Settle training', 'Public companionship', 'Social confidence', 'Café manners', 'Emotional regulation'],
      courses: [
        { code: 'COMP101', name: 'Companion Foundations', credits: 4 },
        { code: 'COMP120', name: 'Attention & Engagement', credits: 3 },
        { code: 'COMP201', name: 'Settle & Relaxation', credits: 5 },
        { code: 'COMP220', name: 'Social Confidence', credits: 4 },
        { code: 'COMP301', name: 'Public Companionship', credits: 6 },
        { code: 'COMP350', name: 'Café & Errand Manners', credits: 4 },
        { code: 'COMP401', name: 'Companion Dog Capstone', credits: 4 }
      ]
    },
    {
      id: 'house',
      prefix: 'HOUS',
      title: 'Independent House Dog',
      tagline: 'Polished manners and easy confidence, even home alone.',
      overview: 'The Independent House Dog pathway builds impeccable household manners and easy independence — ideal for apartment living and dogs who spend part of the day home alone.',
      outcome: 'Graduates are fully house-trained, comfortable alone, crate- and mat-settled, and quietly reliable indoors.',
      forOwnersWho: ['Live in apartments', 'Work outside the home', 'Need a dog comfortable alone', 'Want excellent household manners'],
      coreBehaviors: ['House training', 'Alone-time skills', 'Crate training', 'Mat training', 'Quiet behavior', 'Routine building', 'Household reliability'],
      courses: [
        { code: 'HOUS101', name: 'House Foundations', credits: 4 },
        { code: 'HOUS120', name: 'Potty & Routine Building', credits: 3 },
        { code: 'HOUS201', name: 'Crate & Mat Training', credits: 5 },
        { code: 'HOUS220', name: 'Alone-Time Skills', credits: 4 },
        { code: 'HOUS301', name: 'Quiet & Calm Behavior', credits: 6 },
        { code: 'HOUS350', name: 'Household Reliability', credits: 4 },
        { code: 'HOUS401', name: 'House Dog Capstone', credits: 4 }
      ]
    },
    {
      id: 'working',
      prefix: 'WORK',
      title: 'Working Dog',
      tagline: 'A capable partner ready for real jobs and open acreage.',
      overview: 'The Working Dog pathway develops a capable, task-driven partner for farms and acreage — fluent in directional cues, boundaries, and real jobs.',
      outcome: 'Graduates perform multi-step task chains, hold property boundaries, and work with focus and endurance in the field.',
      forOwnersWho: ['Own farms', 'Manage acreage', 'Need task-oriented working dogs', 'Want advanced job performance'],
      coreBehaviors: ['Task chains', 'Directional cues', 'Property boundaries', 'Problem solving', 'Livestock exposure', 'Work endurance'],
      courses: [
        { code: 'WORK101', name: 'Working Foundations', credits: 4 },
        { code: 'WORK120', name: 'Directional Cues', credits: 3 },
        { code: 'WORK201', name: 'Task Chains', credits: 5 },
        { code: 'WORK220', name: 'Property Boundaries', credits: 4 },
        { code: 'WORK301', name: 'Livestock & Field Exposure', credits: 6 },
        { code: 'WORK350', name: 'Work Endurance', credits: 4 },
        { code: 'WORK401', name: 'Working Dog Capstone', credits: 4 }
      ]
    },
    {
      id: 'service',
      prefix: 'SRVC',
      title: 'Service Dog',
      tagline: 'Focused, reliable, and ready for the world by your side.',
      overview: 'The Service Dog pathway builds public-access readiness and dependable task performance, with the neutrality and focus needed to work anywhere.',
      outcome: 'Graduates remain neutral and focused in public, perform tasks reliably under distraction, and stay engaged with their handler.',
      note: 'This pathway builds the foundational behaviors that support assistance work. It is training, not a legal certification or guarantee of public-access rights, which vary by task, disability, and local law. We are happy to discuss your specific goals during your consultation.',
      forOwnersWho: ['Need trained assistance behaviors', 'Want public access readiness', 'Need reliable task performance'],
      coreBehaviors: ['Public access foundations', 'Focus under distraction', 'Task reliability', 'Public neutrality', 'Handler engagement', 'Advanced impulse control'],
      courses: [
        { code: 'SRVC101', name: 'Service Foundations', credits: 4 },
        { code: 'SRVC120', name: 'Handler Engagement', credits: 3 },
        { code: 'SRVC201', name: 'Public Access Foundations', credits: 5 },
        { code: 'SRVC220', name: 'Focus Under Distraction', credits: 4 },
        { code: 'SRVC301', name: 'Task Reliability', credits: 6 },
        { code: 'SRVC350', name: 'Public Neutrality', credits: 4 },
        { code: 'SRVC401', name: 'Service Dog Capstone', credits: 4 }
      ]
    },
    {
      id: 'performance',
      prefix: 'PERF',
      title: 'Performance Dog',
      tagline: 'Precision and drive for the ring, the course, and the podium.',
      overview: 'The Performance Dog pathway sharpens precision, drive, and ring confidence for sport, competition, and show — built on advanced shaping and competitive obedience.',
      outcome: 'Graduates handle with precision, stay focused in the ring, and bring polished, competition-ready obedience.',
      forOwnersWho: ['Participate in sports', 'Participate in competitions', 'Participate in shows', 'Enjoy advanced training challenges'],
      coreBehaviors: ['Precision handling', 'Performance focus', 'Ring confidence', 'Sport foundations', 'Advanced shaping', 'Competitive obedience'],
      courses: [
        { code: 'PERF101', name: 'Performance Foundations', credits: 4 },
        { code: 'PERF120', name: 'Sport Foundations', credits: 3 },
        { code: 'PERF201', name: 'Precision Handling', credits: 5 },
        { code: 'PERF220', name: 'Ring Confidence', credits: 4 },
        { code: 'PERF301', name: 'Advanced Shaping', credits: 6 },
        { code: 'PERF350', name: 'Competitive Obedience', credits: 4 },
        { code: 'PERF401', name: 'Performance Dog Capstone', credits: 4 }
      ]
    }
  ];

  var SKILLSETS = [
    {
      id: 'house-chores',
      prefix: 'HCHR',
      title: 'House Chores',
      tagline: "Turn everyday tasks into your dog's favorite job.",
      overview: "A practical bundle that turns everyday household tasks into your dog's favorite job — from potty alerts to fetching the laundry.",
      outcome: 'Graduates reliably perform helpful household tasks like retrieving items, working doors and switches, and delivering laundry.',
      focus: 'Useful household assistance behaviors.',
      coreBehaviors: ['Potty alerts', 'Door opening', 'Door closing', 'Light switches', 'Laundry delivery', 'Object retrieval', 'Carrying items'],
      courses: [
        { code: 'HCHR101', name: 'Chore Foundations', credits: 4 },
        { code: 'HCHR150', name: 'Retrieve & Carry', credits: 3 },
        { code: 'HCHR201', name: 'Doors & Switches', credits: 4 },
        { code: 'HCHR301', name: 'Laundry & Helper Tasks', credits: 4 }
      ]
    },
    {
      id: 'party-tricks',
      prefix: 'TRCK',
      title: 'Party Tricks',
      tagline: 'Showstopping fun your friends will never forget.',
      overview: 'A fun bundle of crowd-pleasing tricks that build focus and flair while delighting your friends and family.',
      outcome: 'Graduates perform a polished repertoire of tricks, from spins and bows to play-dead and dance.',
      focus: 'Fun and entertaining behaviors.',
      coreBehaviors: ['Spin', 'Bow', 'Play dead', 'Wave', 'Roll over', 'Sit pretty', 'Dance'],
      courses: [
        { code: 'TRCK101', name: 'Trick Foundations', credits: 4 },
        { code: 'TRCK150', name: 'Spin, Bow & Wave', credits: 3 },
        { code: 'TRCK201', name: 'Roll Over & Play Dead', credits: 4 },
        { code: 'TRCK301', name: 'Sit Pretty & Dance', credits: 4 }
      ]
    },
    {
      id: 'public-manners',
      prefix: 'PUBM',
      title: 'Public Manners',
      tagline: 'Take your dog anywhere with calm, polished confidence.',
      overview: 'Everything your dog needs to go anywhere with you confidently — calm in restaurants, polite with strangers, and neutral in busy spaces.',
      outcome: 'Graduates walk politely on a loose leash, settle in public, and stay neutral around people and distractions.',
      focus: 'Taking dogs anywhere confidently.',
      coreBehaviors: ['Loose leash walking', 'Settling in restaurants', 'Greeting strangers', 'Public neutrality', 'Café etiquette'],
      courses: [
        { code: 'PUBM101', name: 'Public Foundations', credits: 4 },
        { code: 'PUBM150', name: 'Loose-Leash Walking', credits: 3 },
        { code: 'PUBM201', name: 'Greetings & Neutrality', credits: 4 },
        { code: 'PUBM301', name: 'Café & Restaurant Manners', credits: 4 }
      ]
    },
    {
      id: 'off-leash',
      prefix: 'OFFL',
      title: 'Off-Leash Freedom',
      tagline: 'Rock-solid reliability, even at a distance.',
      overview: 'A reliability-focused bundle that builds rock-solid recall and control at a distance, even in distracting environments.',
      outcome: 'Graduates recall reliably, hold long-distance stays, and respond to remote cues with focus.',
      focus: 'Reliability at a distance.',
      coreBehaviors: ['Recall', 'Emergency recall', 'Long-distance stays', 'Remote cues', 'Environmental focus'],
      courses: [
        { code: 'OFFL101', name: 'Recall Foundations', credits: 4 },
        { code: 'OFFL150', name: 'Distance Stays', credits: 3 },
        { code: 'OFFL201', name: 'Emergency Recall', credits: 4 },
        { code: 'OFFL301', name: 'Remote Cues & Focus', credits: 4 }
      ]
    },
    {
      id: 'canine-fitness',
      prefix: 'FITN',
      title: 'Canine Fitness',
      tagline: 'Strength, balance, and body awareness for a healthier dog.',
      overview: 'A conditioning bundle for a healthier, more body-aware dog — building balance, strength, and endurance while preventing injury.',
      outcome: 'Graduates demonstrate improved balance, body awareness, strength, and endurance.',
      focus: 'Physical conditioning.',
      coreBehaviors: ['Balance work', 'Body awareness', 'Strength exercises', 'Endurance building', 'Injury prevention'],
      courses: [
        { code: 'FITN101', name: 'Fitness Foundations', credits: 4 },
        { code: 'FITN150', name: 'Balance & Body Awareness', credits: 3 },
        { code: 'FITN201', name: 'Strength & Conditioning', credits: 4 },
        { code: 'FITN301', name: 'Endurance & Injury Prevention', credits: 4 }
      ]
    },
    {
      id: 'nose-work',
      prefix: 'NOSE',
      title: 'Nose Work',
      tagline: 'Unlock your dog\'s nose with the thrill of the hunt.',
      overview: 'A scent-detection bundle that channels your dog\'s natural sniffing instincts into focused searching — building odor recognition, methodical searches, and confident alerts across containers, rooms, exteriors, and vehicles.',
      outcome: 'Graduates recognize and follow target odors, work containers, interiors, exteriors, and vehicles methodically, and give a clear, reliable alert at source.',
      focus: 'Scent detection and searching.',
      coreBehaviors: ['Odor imprinting', 'Target-odor recognition', 'Container searches', 'Interior searches', 'Exterior searches', 'Vehicle searches', 'Reliable alerts'],
      courses: [
        { code: 'NOSE101', name: 'Nose Work Foundations', credits: 4 },
        { code: 'NOSE150', name: 'Odor Imprinting & Recognition', credits: 3 },
        { code: 'NOSE201', name: 'Container & Interior Searches', credits: 4 },
        { code: 'NOSE301', name: 'Exterior & Vehicle Searches', credits: 4 }
      ]
    }
  ];

  var JOBS = [
    {
      id: 'hunting',
      prefix: 'HUNT',
      title: 'Hunting & Retrieval',
      tagline: 'A steady gun dog who marks, holds, and delivers to hand.',
      overview: 'The Hunting & Retrieval pathway develops a focused field partner — steady to shot, reliable on marked and blind retrieves, and soft-mouthed to deliver game cleanly to hand across upland and waterfowl work.',
      outcome: 'Graduates hold steady to shot, mark and run blind retrieves, take handling cues at a distance, and deliver to hand with a soft mouth.',
      coreBehaviors: ['Steadiness to shot', 'Marked retrieves', 'Blind retrieves', 'Handling at distance', 'Soft mouth delivery', 'Water entries', 'Upland quartering'],
      courses: [
        { code: 'HUNT101', name: 'Gun Dog Foundations', credits: 4 },
        { code: 'HUNT150', name: 'Marks & Memory Retrieves', credits: 4 },
        { code: 'HUNT201', name: 'Steadiness & Field Manners', credits: 5 },
        { code: 'HUNT301', name: 'Blind Retrieves & Handling', credits: 5 },
        { code: 'HUNT401', name: 'Field Capstone', credits: 4 }
      ]
    },
    {
      id: 'search-rescue',
      prefix: 'SRCH',
      title: 'Search & Rescue',
      tagline: 'A driven nose with the stamina to bring people home.',
      overview: 'The Search & Rescue pathway builds the scent skills, endurance, and handler teamwork behind air-scent and trailing work — preparing a confident, agile dog for wilderness searches and disciplined alerts.',
      outcome: 'Graduates work air-scent and trailing problems, negotiate rubble and rough terrain confidently, give a trained final response, and refind their handler under fatigue.',
      coreBehaviors: ['Air-scent searching', 'Trailing', 'Trained final response', 'Refind behavior', 'Agility & rubble', 'Directed search', 'Endurance'],
      courses: [
        { code: 'SRCH101', name: 'SAR Foundations', credits: 4 },
        { code: 'SRCH150', name: 'Scent Theory & Air-Scent', credits: 4 },
        { code: 'SRCH201', name: 'Trailing & Tracking', credits: 5 },
        { code: 'SRCH301', name: 'Agility, Rubble & Alerts', credits: 5 },
        { code: 'SRCH401', name: 'Search & Rescue Capstone', credits: 4 }
      ]
    },
    {
      id: 'therapy',
      prefix: 'THER',
      title: 'Therapy Work',
      tagline: 'A gentle, steady presence that brings calm and comfort.',
      overview: 'The Therapy Work pathway shapes a calm, social, beautifully-mannered dog for visits to hospitals, schools, and care facilities — neutral around equipment and crowds, and a reassuring presence for the people they meet.',
      outcome: 'Graduates greet gently, settle for long visits, stay neutral around medical equipment and wheelchairs, and remain calm and confident in busy, novel environments.',
      coreBehaviors: ['Gentle greetings', 'Calm settling', 'Equipment neutrality', 'Crowd confidence', 'Handler focus', 'Leave-it reliability', 'Soft handling tolerance'],
      courses: [
        { code: 'THER101', name: 'Therapy Foundations', credits: 4 },
        { code: 'THER150', name: 'Gentle Greetings & Handling', credits: 3 },
        { code: 'THER201', name: 'Facility & Equipment Neutrality', credits: 4 },
        { code: 'THER301', name: 'Visit Readiness & Evaluation Prep', credits: 4 }
      ]
    },
    {
      id: 'livestock',
      prefix: 'LVST',
      title: 'Livestock Work',
      tagline: 'A biddable partner who reads stock and holds the line.',
      overview: 'The Livestock Work pathway develops a controlled, biddable herding partner — responsive to directional and stop commands, balanced on stock, and dependable around the gather, drive, and pen.',
      outcome: 'Graduates respond to directional and stop commands at a distance, balance and move stock calmly, and work the gather, drive, and pen with control.',
      coreBehaviors: ['Directional commands', 'Stop & steady', 'Balance on stock', 'Gathering', 'Driving', 'Penning', 'Boundary control'],
      courses: [
        { code: 'LVST101', name: 'Herding Foundations', credits: 4 },
        { code: 'LVST150', name: 'Directionals & Stops', credits: 4 },
        { code: 'LVST201', name: 'Balance, Gather & Drive', credits: 5 },
        { code: 'LVST301', name: 'Penning & Practical Stock Work', credits: 5 },
        { code: 'LVST401', name: 'Livestock Work Capstone', credits: 4 }
      ]
    }
  ];

  /* ============================================================
     Derivation helpers
     ============================================================ */

  // Parse the trailing number from a course code (e.g. ADVN201 -> 201).
  function courseNumber(code) {
    var m = String(code).match(/(\d+)\s*$/);
    return m ? parseInt(m[1], 10) : 0;
  }

  // A short human level label based on the course number.
  function courseLevel(num) {
    if (num >= 400) return 'Capstone';
    if (num >= 300) return 'Advanced';
    if (num >= 200) return 'Intermediate';
    return 'Foundation';
  }

  // Every course offers the same three options — In-Person, Hybrid, Remote.
  // Modes are no longer course-specific; the only choice is delivery mode.
  // A single quarter is assigned per course (rotating) purely so the
  // per-quarter credit cap can still spread load realistically; final
  // scheduling is confirmed at the consultation.
  function buildSections(code, idx) {
    var quarter = CONFIG.quarters[idx % CONFIG.quarters.length];
    return CONFIG.modes.map(function (mode, i) {
      var num = String(i + 1).padStart(2, '0');
      return {
        id: code + '-' + num,
        section: num,
        quarter: quarter,
        mode: mode
      };
    });
  }

  // A short, one-sentence description derived from the course's level so
  // every class in the catalog reads with a little context.
  function courseBlurb(course) {
    var n = course.name;
    var prog = course.programTitle;
    if (/foundation/i.test(n)) {
      return 'Introduces the core skills and mindset that launch the ' + prog + ' pathway.';
    }
    if (course.level === 'Capstone') {
      return 'A graduation capstone that pulls every ' + prog + ' skill together into one polished performance.';
    }
    if (course.level === 'Advanced') {
      return 'Refines ' + n.toLowerCase() + ' into a dependable, real-world standard.';
    }
    if (course.level === 'Intermediate') {
      return 'Develops ' + n.toLowerCase() + ' with added focus around everyday distractions.';
    }
    return 'Builds practical ' + n.toLowerCase() + ' skills your dog can rely on.';
  }

  // Cost helpers (credits drive everything).
  function courseCost(course) {
    return course.credits * CONFIG.pricePerCredit;
  }
  function formatMoney(amount) {
    return '$' + Number(amount).toLocaleString('en-US');
  }

  // Lookups built during finalize().
  var programsById = {};
  var courseByCode = {};
  var sectionById = {};
  var allCourses = [];
  var sectionIndex = 0;

  function finalizeProgram(program, type) {
    program.type = type; // 'lifestyle' | 'skillset'
    // Web-optimized card/hero photo, named by program id
    // (see scripts/optimize-academy-images.js).
    program.image = 'assets/dogs/cards/' + program.id + '.jpg';
    program.requiredCredits = 0;
    program.courses.forEach(function (course) {
      var num = courseNumber(course.code);
      course.number = num;
      course.level = courseLevel(num);
      course.programId = program.id;
      course.programTitle = program.title;
      course.programType = type;
      course.prefix = program.prefix;
      course.cost = courseCost(course);
      course.desc = courseBlurb(course);
      course.sections = buildSections(course.code, sectionIndex++);
      course.sections.forEach(function (s) {
        s.courseCode = course.code;
        s.courseName = course.name;
        s.credits = course.credits;
        s.programId = program.id;
        s.cost = course.cost;
        sectionById[s.id] = s;
      });
      program.requiredCredits += course.credits;
      courseByCode[course.code] = course;
      allCourses.push(course);
    });
    program.totalCost = program.requiredCredits * CONFIG.pricePerCredit;
    program.courseCount = program.courses.length;
    programsById[program.id] = program;
  }

  LIFESTYLES.forEach(function (p) { finalizeProgram(p, 'lifestyle'); });
  SKILLSETS.forEach(function (p) { finalizeProgram(p, 'skillset'); });
  JOBS.forEach(function (p) { finalizeProgram(p, 'job'); });

  var ALL_PROGRAMS = LIFESTYLES.concat(SKILLSETS).concat(JOBS);

  /* ============================================================
     Public lookup helpers
     ============================================================ */
  function getProgram(id) { return programsById[id] || null; }
  function getCourse(code) { return courseByCode[code] || null; }
  function getSection(id) { return sectionById[id] || null; }

  // Filter the flat section list for the catalog.
  function filterSections(opts) {
    opts = opts || {};
    var text = (opts.search || '').trim().toLowerCase();
    return allCourses.reduce(function (rows, course) {
      // Course-level filters
      if (opts.type && course.programType !== opts.type) return rows;
      if (opts.programId && course.programId !== opts.programId) return rows;
      if (opts.minCredits && course.credits < opts.minCredits) return rows;
      if (opts.maxCredits && course.credits > opts.maxCredits) return rows;
      if (text) {
        var hay = (course.code + ' ' + course.name + ' ' + course.programTitle + ' ' + course.prefix).toLowerCase();
        if (hay.indexOf(text) === -1) return rows;
      }
      course.sections.forEach(function (s) {
        if (opts.quarter && s.quarter !== opts.quarter) return;
        if (opts.mode && s.mode !== opts.mode) return;
        rows.push({ course: course, section: s });
      });
      return rows;
    }, []);
  }

  // Group the filtered catalog by course so the same class isn't repeated
  // once per section. Returns [{ course, sections: [matching sections] }].
  function filterCourses(opts) {
    opts = opts || {};
    var text = (opts.search || '').trim().toLowerCase();
    return allCourses.reduce(function (rows, course) {
      if (opts.type && course.programType !== opts.type) return rows;
      if (opts.programId && course.programId !== opts.programId) return rows;
      if (opts.minCredits && course.credits < opts.minCredits) return rows;
      if (opts.maxCredits && course.credits > opts.maxCredits) return rows;
      if (text) {
        var hay = (course.code + ' ' + course.name + ' ' + course.programTitle + ' ' + course.prefix).toLowerCase();
        if (hay.indexOf(text) === -1) return rows;
      }
      var sections = course.sections.filter(function (s) {
        if (opts.quarter && s.quarter !== opts.quarter) return false;
        if (opts.mode && s.mode !== opts.mode) return false;
        return true;
      });
      if (sections.length) rows.push({ course: course, sections: sections });
      return rows;
    }, []);
  }

  /* ============================================================
     Publish
     ============================================================ */
  var CK9 = {
    CONFIG: CONFIG,
    lifestyles: LIFESTYLES,
    skillsets: SKILLSETS,
    jobs: JOBS,
    programs: ALL_PROGRAMS,
    allCourses: allCourses,
    getProgram: getProgram,
    getCourse: getCourse,
    getSection: getSection,
    filterSections: filterSections,
    filterCourses: filterCourses,
    courseCost: courseCost,
    formatMoney: formatMoney
  };

  global.CK9 = CK9;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CK9;
  }
})(typeof window !== 'undefined' ? window : this);
