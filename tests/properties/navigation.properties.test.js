const fc = require('fast-check');
const { loadHTMLFile, fileExists } = require('../helpers/dom-loader');
const { htmlPageGenerator } = require('../helpers/generators');

/**
 * Feature: dog-training-website, Property 1: All pages have complete navigation
 * Validates: Requirements 2.1, 2.2
 */
describe('Property 1: All pages have complete navigation', () => {
  test('For any HTML page, navigation contains links to all main pages', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const doc = loadHTMLFile(pagePath);
        const nav = doc.querySelector('nav');
        
        // Navigation element must exist
        expect(nav).toBeTruthy();
        
        // Check for required navigation links
        const homeLink = nav.querySelector('a[href*="index"]');
        const servicesLink = nav.querySelector('a[href*="services"]');
        const aboutLink = nav.querySelector('a[href*="about"]');
        const contactLink = nav.querySelector('a[href*="contact"]');
        
        expect(homeLink).toBeTruthy();
        expect(servicesLink).toBeTruthy();
        expect(aboutLink).toBeTruthy();
        expect(contactLink).toBeTruthy();
        
        // Verify all navigation links have valid href attributes
        const links = nav.querySelectorAll('a');
        links.forEach(link => {
          const href = link.getAttribute('href');
          // Links should have href attributes
          expect(href).toBeTruthy();
          // Links should not be empty
          expect(href.trim().length).toBeGreaterThan(0);
        });
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: dog-training-website, Property 2: Navigation indicates active page
 * Validates: Requirements 2.5
 */
describe('Property 2: Navigation indicates active page', () => {
  test('For any page, navigation has an active state indicator', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const doc = loadHTMLFile(pagePath);
        const nav = doc.querySelector('nav');
        
        expect(nav).toBeTruthy();
        
        // Check if any nav item has an active class or similar indicator
        const activeItem = nav.querySelector('.nav-item.active, .active, [aria-current="page"]');
        
        // At least one navigation item should be marked as active
        expect(activeItem).toBeTruthy();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: dog-training-website, Property 3: Mobile responsive navigation
 * Validates: Requirements 2.3
 */
describe('Property 3: Mobile responsive navigation', () => {
  test('For any page at mobile viewport width, navigation has hamburger menu', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const doc = loadHTMLFile(pagePath);
        const nav = doc.querySelector('nav');
        
        expect(nav).toBeTruthy();
        
        // Check for hamburger menu toggle button
        const hamburger = nav.querySelector('.hamburger, button[aria-label*="menu"], button[aria-label*="navigation"]');
        expect(hamburger).toBeTruthy();
        
        // Hamburger should have aria-expanded attribute for accessibility
        const ariaExpanded = hamburger.getAttribute('aria-expanded');
        expect(ariaExpanded).toBeTruthy();
        expect(['true', 'false']).toContain(ariaExpanded);
        
        // Navigation menu should exist
        const navMenu = nav.querySelector('.nav-menu, ul');
        expect(navMenu).toBeTruthy();
      }),
      { numRuns: 100 }
    );
  });
});
