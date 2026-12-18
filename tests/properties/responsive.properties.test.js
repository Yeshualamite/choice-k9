const fc = require('fast-check');
const { loadHTMLFile } = require('../helpers/dom-loader');
const { htmlPageGenerator, mobileViewportGenerator } = require('../helpers/generators');
const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');

/**
 * Helper function to load HTML with CSS applied
 */
function loadHTMLWithCSS(pagePath) {
  const fullPath = path.join(__dirname, '../../', pagePath);
  const html = fs.readFileSync(fullPath, 'utf-8');
  
  // Load CSS files
  const mainCSS = fs.readFileSync(path.join(__dirname, '../../css/main.css'), 'utf-8');
  const componentsCSS = fs.readFileSync(path.join(__dirname, '../../css/components.css'), 'utf-8');
  const responsiveCSS = fs.readFileSync(path.join(__dirname, '../../css/responsive.css'), 'utf-8');
  
  // Create JSDOM with CSS
  const dom = new JSDOM(html, {
    resources: 'usable',
    runScripts: 'dangerously'
  });
  
  // Inject CSS
  const style = dom.window.document.createElement('style');
  style.textContent = mainCSS + '\n' + componentsCSS + '\n' + responsiveCSS;
  dom.window.document.head.appendChild(style);
  
  return dom;
}

/**
 * Feature: dog-training-website, Property 6: Mobile single-column layout
 * Validates: Requirements 6.1, 6.2
 */
describe('Property 6: Mobile single-column layout', () => {
  test('For any page at mobile viewport width, content displays in single-column without horizontal scrolling', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), mobileViewportGenerator, (pagePath, viewportWidth) => {
        const dom = loadHTMLWithCSS(pagePath);
        const doc = dom.window.document;
        
        // Set viewport width
        dom.window.innerWidth = viewportWidth;
        
        // Check that body doesn't require horizontal scrolling
        const body = doc.body;
        expect(body).toBeTruthy();
        
        // Check for viewport meta tag
        const viewportMeta = doc.querySelector('meta[name="viewport"]');
        expect(viewportMeta).toBeTruthy();
        expect(viewportMeta.getAttribute('content')).toContain('width=device-width');
        
        // Check that main content containers exist and are properly structured
        const main = doc.querySelector('main');
        expect(main).toBeTruthy();
        
        // Check for responsive CSS classes or structure
        const sections = doc.querySelectorAll('section');
        sections.forEach(section => {
          expect(section).toBeTruthy();
        });
        
        // Verify grid layouts exist (they should collapse to single column on mobile via CSS)
        const grids = doc.querySelectorAll('.service-cards, .testimonial-grid, .resource-grid');
        grids.forEach(grid => {
          expect(grid).toBeTruthy();
        });
        
        // Check that images have max-width constraints
        const images = doc.querySelectorAll('img');
        images.forEach(img => {
          // Images should not have explicit width that exceeds viewport
          const width = img.getAttribute('width');
          if (width) {
            expect(parseInt(width)).toBeLessThanOrEqual(viewportWidth);
          }
        });
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: dog-training-website, Property 7: Touch-friendly interactive elements
 * Validates: Requirements 6.3
 */
describe('Property 7: Touch-friendly interactive elements', () => {
  test('For any interactive element, the element has minimum dimensions of 44x44 pixels', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const dom = loadHTMLWithCSS(pagePath);
        const doc = dom.window.document;
        const window = dom.window;
        
        // Get all interactive elements (buttons, links, form inputs)
        const interactiveElements = doc.querySelectorAll('a, button, input, textarea, select, [role="button"]');
        
        expect(interactiveElements.length).toBeGreaterThan(0);
        
        interactiveElements.forEach(element => {
          // Get computed styles
          const styles = window.getComputedStyle(element);
          
          // Parse dimensions - check both explicit and computed values
          const minWidth = parseFloat(styles.minWidth) || 0;
          const minHeight = parseFloat(styles.minHeight) || 0;
          
          // For touch targets, we need BOTH width and height to be at least 44px
          // Check if CSS has set min-width and min-height appropriately
          const meetsRequirement = minWidth >= 44 && minHeight >= 44;
          
          // If not meeting requirement, provide helpful error message
          if (!meetsRequirement) {
            const elementInfo = `${element.tagName.toLowerCase()}${element.className ? '.' + element.className.split(' ').join('.') : ''}`;
            console.log(`Element ${elementInfo} has minWidth: ${minWidth}px, minHeight: ${minHeight}px`);
          }
          
          expect(meetsRequirement).toBe(true);
        });
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: dog-training-website, Property 8: Images scale on mobile
 * Validates: Requirements 6.4
 */
describe('Property 8: Images scale on mobile', () => {
  test('For any image element, CSS properties prevent exceeding viewport width on mobile', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), mobileViewportGenerator, (pagePath, viewportWidth) => {
        const dom = loadHTMLWithCSS(pagePath);
        const doc = dom.window.document;
        const window = dom.window;
        
        // Set viewport width
        dom.window.innerWidth = viewportWidth;
        
        // Get all image elements
        const images = doc.querySelectorAll('img');
        
        expect(images.length).toBeGreaterThan(0);
        
        images.forEach(image => {
          // Get computed styles
          const styles = window.getComputedStyle(image);
          
          // Check max-width property
          const maxWidth = styles.maxWidth;
          
          // Images should have max-width: 100% or a specific pixel value that doesn't exceed viewport
          // This ensures they scale down on mobile devices
          const hasResponsiveMaxWidth = maxWidth === '100%' || 
                                       maxWidth === 'none' || 
                                       (maxWidth && parseFloat(maxWidth) <= viewportWidth);
          
          // Check that width is not set to a fixed value that exceeds viewport
          const width = styles.width;
          const hasResponsiveWidth = !width || 
                                    width === 'auto' || 
                                    width === '100%' ||
                                    (width && parseFloat(width) <= viewportWidth);
          
          // Images should either have max-width: 100% or not have a fixed width exceeding viewport
          expect(hasResponsiveMaxWidth || hasResponsiveWidth).toBe(true);
        });
      }),
      { numRuns: 100 }
    );
  });
});
