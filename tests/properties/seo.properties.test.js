const fc = require('fast-check');
const { loadHTMLFile } = require('../helpers/dom-loader');
const { htmlPageGenerator } = require('../helpers/generators');

/**
 * Feature: dog-training-website, Property 14: Pages have SEO meta tags
 * Validates: Requirements 9.1, 9.5
 */
describe('Property 14: Pages have SEO meta tags', () => {
  test('For any HTML page, the page contains title, meta description, and canonical link', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const doc = loadHTMLFile(pagePath);
        
        // Check for title tag
        const title = doc.querySelector('title');
        expect(title).toBeTruthy();
        expect(title.textContent.trim().length).toBeGreaterThan(0);
        
        // Check for meta description
        const metaDescription = doc.querySelector('meta[name="description"]');
        expect(metaDescription).toBeTruthy();
        expect(metaDescription.getAttribute('content').trim().length).toBeGreaterThan(0);
        
        // Check for canonical link
        const canonical = doc.querySelector('link[rel="canonical"]');
        expect(canonical).toBeTruthy();
        expect(canonical.getAttribute('href').trim().length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: dog-training-website, Property 15: Semantic heading hierarchy
 * Validates: Requirements 9.2
 */
describe('Property 15: Semantic heading hierarchy', () => {
  test('For any HTML page, headings follow proper hierarchy without skipping levels', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const doc = loadHTMLFile(pagePath);
        
        // Get all heading elements
        const headings = Array.from(doc.querySelectorAll('h1, h2, h3, h4, h5, h6'));
        
        // There should be exactly one h1
        const h1Count = headings.filter(h => h.tagName === 'H1').length;
        expect(h1Count).toBe(1);
        
        // Check hierarchy - no level should be skipped
        const levels = headings.map(h => parseInt(h.tagName.charAt(1)));
        
        for (let i = 1; i < levels.length; i++) {
          const currentLevel = levels[i];
          const previousLevel = levels[i - 1];
          
          // Current level should not skip more than one level from previous
          // (e.g., h2 can follow h1, h3 can follow h2, but h4 cannot follow h2)
          if (currentLevel > previousLevel) {
            expect(currentLevel - previousLevel).toBeLessThanOrEqual(1);
          }
        }
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: dog-training-website, Property 16: Open Graph tags present
 * Validates: Requirements 9.4
 */
describe('Property 16: Open Graph tags present', () => {
  test('For any HTML page, the page contains required Open Graph meta tags', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const doc = loadHTMLFile(pagePath);
        
        // Check for og:title
        const ogTitle = doc.querySelector('meta[property="og:title"]');
        expect(ogTitle).toBeTruthy();
        expect(ogTitle.getAttribute('content').trim().length).toBeGreaterThan(0);
        
        // Check for og:description
        const ogDescription = doc.querySelector('meta[property="og:description"]');
        expect(ogDescription).toBeTruthy();
        expect(ogDescription.getAttribute('content').trim().length).toBeGreaterThan(0);
        
        // Check for og:image
        const ogImage = doc.querySelector('meta[property="og:image"]');
        expect(ogImage).toBeTruthy();
        expect(ogImage.getAttribute('content').trim().length).toBeGreaterThan(0);
        
        // Check for og:url
        const ogUrl = doc.querySelector('meta[property="og:url"]');
        expect(ogUrl).toBeTruthy();
        expect(ogUrl.getAttribute('content').trim().length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });
});
