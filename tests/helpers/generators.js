const fc = require('fast-check');
const { getAllHTMLFiles } = require('./dom-loader');

/**
 * Generator for all HTML pages in the site
 */
const htmlPageGenerator = () => {
  const pages = getAllHTMLFiles();
  if (pages.length === 0) {
    // Fallback to expected pages if none exist yet
    return fc.constantFrom(
      'index.html',
      'services.html',
      'consultation.html',
      'virtual-lessons.html',
      'private-lessons.html',
      'day-training.html',
      'about.html',
      'contact.html'
    );
  }
  return fc.constantFrom(...pages);
};

/**
 * Generator for viewport widths
 */
const viewportWidthGenerator = fc.integer({ min: 320, max: 1920 });

/**
 * Generator for mobile viewport widths
 */
const mobileViewportGenerator = fc.integer({ min: 320, max: 768 });

/**
 * Generator for desktop viewport widths
 */
const desktopViewportGenerator = fc.integer({ min: 769, max: 1920 });

/**
 * Generator for form field combinations with invalid data
 * Generates combinations where at least one required field is missing or invalid
 */
const invalidFormDataGenerator = fc.oneof(
  // Missing name
  fc.record({
    name: fc.constant(''),
    email: fc.emailAddress(),
    phone: fc.option(fc.string()),
    message: fc.string({ minLength: 10, maxLength: 500 })
  }),
  // Invalid email
  fc.record({
    name: fc.string({ minLength: 2, maxLength: 100 }),
    email: fc.oneof(
      fc.constant(''),
      fc.constant('invalid'),
      fc.constant('test@'),
      fc.constant('@test.com'),
      fc.constant('test.com')
    ),
    phone: fc.option(fc.string()),
    message: fc.string({ minLength: 10, maxLength: 500 })
  }),
  // Message too short
  fc.record({
    name: fc.string({ minLength: 2, maxLength: 100 }),
    email: fc.emailAddress(),
    phone: fc.option(fc.string()),
    message: fc.string({ minLength: 0, maxLength: 9 })
  }),
  // Name too short
  fc.record({
    name: fc.string({ minLength: 0, maxLength: 1 }),
    email: fc.emailAddress(),
    phone: fc.option(fc.string()),
    message: fc.string({ minLength: 10, maxLength: 500 })
  }),
  // Multiple fields invalid
  fc.record({
    name: fc.constant(''),
    email: fc.constant(''),
    phone: fc.option(fc.string()),
    message: fc.constant('')
  })
);

/**
 * Generator for valid form data
 */
const validFormDataGenerator = fc.record({
  name: fc.string({ minLength: 2, maxLength: 100 }),
  email: fc.emailAddress(),
  phone: fc.option(fc.string({ minLength: 10, maxLength: 20 })),
  message: fc.string({ minLength: 10, maxLength: 500 })
});

module.exports = {
  htmlPageGenerator,
  viewportWidthGenerator,
  mobileViewportGenerator,
  desktopViewportGenerator,
  invalidFormDataGenerator,
  validFormDataGenerator
};
