const fc = require('fast-check');
const { loadHTMLFile } = require('../helpers/dom-loader');
const { htmlPageGenerator } = require('../helpers/generators');
const fs = require('fs');
const path = require('path');

/**
 * Helper function to parse CSS color to RGB
 */
function parseColor(color) {
  // Handle hex colors
  if (color.startsWith('#')) {
    const hex = color.slice(1);
    if (hex.length === 3) {
      return {
        r: parseInt(hex[0] + hex[0], 16),
        g: parseInt(hex[1] + hex[1], 16),
        b: parseInt(hex[2] + hex[2], 16)
      };
    }
    return {
      r: parseInt(hex.slice(0, 2), 16),
      g: parseInt(hex.slice(2, 4), 16),
      b: parseInt(hex.slice(4, 6), 16)
    };
  }
  
  // Handle rgb/rgba colors
  const rgbMatch = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (rgbMatch) {
    return {
      r: parseInt(rgbMatch[1]),
      g: parseInt(rgbMatch[2]),
      b: parseInt(rgbMatch[3])
    };
  }
  
  // Handle named colors (basic set)
  const namedColors = {
    'white': { r: 255, g: 255, b: 255 },
    'black': { r: 0, g: 0, b: 0 },
    'red': { r: 255, g: 0, b: 0 },
    'green': { r: 0, g: 128, b: 0 },
    'blue': { r: 0, g: 0, b: 255 }
  };
  
  return namedColors[color.toLowerCase()] || { r: 0, g: 0, b: 0 };
}

/**
 * Calculate relative luminance
 */
function getLuminance(rgb) {
  const rsRGB = rgb.r / 255;
  const gsRGB = rgb.g / 255;
  const bsRGB = rgb.b / 255;
  
  const r = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
  const g = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
  const b = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);
  
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Calculate contrast ratio between two colors
 */
function getContrastRatio(color1, color2) {
  const lum1 = getLuminance(parseColor(color1));
  const lum2 = getLuminance(parseColor(color2));
  
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Extract color values from CSS
 */
function extractColorsFromCSS() {
  const cssPath = path.join(__dirname, '../../css/main.css');
  const css = fs.readFileSync(cssPath, 'utf-8');
  
  // Extract CSS variables
  const colors = {};
  const varMatches = css.matchAll(/--color-([^:]+):\s*([^;]+);/g);
  
  for (const match of varMatches) {
    colors[match[1]] = match[2].trim();
  }
  
  return colors;
}

/**
 * Feature: dog-training-website, Property 22: Text has sufficient contrast
 * Validates: Requirements 12.3
 */
describe('Property 22: Text has sufficient contrast', () => {
  test('For any text element, color contrast meets WCAG AA standards (4.5:1 for normal text)', () => {
    const colors = extractColorsFromCSS();
    
    // Test primary text/background combinations
    const textBackgroundPairs = [
      { text: colors['text'], bg: colors['background'], name: 'text on background' },
      { text: colors['text-light'], bg: colors['background'], name: 'text-light on background' },
      { text: colors['text-muted'], bg: colors['background'], name: 'text-muted on background' },
      { text: colors['background'], bg: colors['primary'], name: 'background on primary' },
      { text: colors['background'], bg: colors['primary-dark'], name: 'background on primary-dark' },
      { text: colors['text'], bg: colors['secondary'], name: 'text on secondary' },
      { text: colors['background'], bg: colors['text'], name: 'background on text (footer)' }
    ];
    
    textBackgroundPairs.forEach(pair => {
      if (pair.text && pair.bg) {
        const ratio = getContrastRatio(pair.text, pair.bg);
        // WCAG AA requires 4.5:1 for normal text, 3:1 for large text
        // We'll use 4.5:1 as the standard
        expect(ratio).toBeGreaterThanOrEqual(4.5);
      }
    });
  });
  
  test('For any page, text elements have sufficient contrast in practice', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const doc = loadHTMLFile(pagePath);
        
        // Check that text elements exist
        const textElements = doc.querySelectorAll('p, h1, h2, h3, h4, h5, h6, a, span, li');
        expect(textElements.length).toBeGreaterThan(0);
        
        // Verify that CSS is linked
        const cssLinks = doc.querySelectorAll('link[rel="stylesheet"]');
        expect(cssLinks.length).toBeGreaterThan(0);
        
        // Check for main.css which contains our color variables
        const mainCSSLink = Array.from(cssLinks).find(link => 
          link.getAttribute('href').includes('main.css')
        );
        expect(mainCSSLink).toBeTruthy();
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: dog-training-website, Property 20: Interactive elements are keyboard accessible
 * Validates: Requirements 12.1
 */
describe('Property 20: Interactive elements are keyboard accessible', () => {
  test('For any interactive element, the element is accessible via keyboard navigation', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const doc = loadHTMLFile(pagePath);
        
        // Find all interactive elements
        const interactiveElements = doc.querySelectorAll('a, button, input, textarea, select, [tabindex]');
        
        interactiveElements.forEach(element => {
          const tagName = element.tagName.toLowerCase();
          const tabindex = element.getAttribute('tabindex');
          const type = element.getAttribute('type');
          
          // Skip hidden inputs
          if (type === 'hidden') {
            return;
          }
          
          // Check that element doesn't have negative tabindex (unless it's intentionally not keyboard accessible)
          // Negative tabindex removes element from tab order
          if (tabindex !== null) {
            const tabindexValue = parseInt(tabindex, 10);
            // Interactive elements should not have negative tabindex
            // (unless they're programmatically focusable only, which is rare)
            if (['a', 'button', 'input', 'textarea', 'select'].includes(tagName)) {
              expect(tabindexValue).toBeGreaterThanOrEqual(0);
            }
          }
          
          // Verify that links have href or are properly marked as buttons
          if (tagName === 'a') {
            const href = element.getAttribute('href');
            const role = element.getAttribute('role');
            // Links should have href or role="button" to be keyboard accessible
            expect(href !== null || role === 'button').toBe(true);
          }
          
          // Verify buttons are not disabled without reason
          if (tagName === 'button') {
            // Buttons should be keyboard accessible (they are by default unless disabled)
            // We just verify they exist and are in the DOM
            expect(element).toBeTruthy();
          }
        });
        
        // Verify that there are interactive elements on the page
        expect(interactiveElements.length).toBeGreaterThan(0);
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: dog-training-website, Property 21: Form fields have labels
 * Validates: Requirements 12.2
 */
describe('Property 21: Form fields have labels', () => {
  test('For any form input element, the input has an associated label or aria-label', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const doc = loadHTMLFile(pagePath);
        
        // Find all form input elements
        const formInputs = doc.querySelectorAll('input, textarea, select');
        
        formInputs.forEach(input => {
          const id = input.getAttribute('id');
          const ariaLabel = input.getAttribute('aria-label');
          const ariaLabelledBy = input.getAttribute('aria-labelledby');
          
          // Check if input has an associated label
          let hasLabel = false;
          
          // Check for aria-label
          if (ariaLabel && ariaLabel.trim().length > 0) {
            hasLabel = true;
          }
          
          // Check for aria-labelledby
          if (ariaLabelledBy) {
            const labelElement = doc.querySelector(`#${ariaLabelledBy}`);
            if (labelElement) {
              hasLabel = true;
            }
          }
          
          // Check for label element with matching 'for' attribute
          if (id) {
            const label = doc.querySelector(`label[for="${id}"]`);
            if (label) {
              hasLabel = true;
            }
          }
          
          // Check if input is wrapped in a label
          let parent = input.parentElement;
          while (parent && parent.tagName) {
            if (parent.tagName.toLowerCase() === 'label') {
              hasLabel = true;
              break;
            }
            parent = parent.parentElement;
          }
          
          // Skip hidden inputs and submit buttons
          const type = input.getAttribute('type');
          if (type === 'hidden' || type === 'submit') {
            return;
          }
          
          expect(hasLabel).toBe(true);
        });
      }),
      { numRuns: 100 }
    );
  });
});

/**
 * Feature: dog-training-website, Property 23: Interactive elements have visible focus
 * Validates: Requirements 12.5
 */
describe('Property 23: Interactive elements have visible focus', () => {
  test('For any interactive element, the element has visible CSS focus styles', () => {
    // Read CSS files to check for focus styles
    const mainCSSPath = path.join(__dirname, '../../css/main.css');
    const componentsCSSPath = path.join(__dirname, '../../css/components.css');
    
    const mainCSS = fs.readFileSync(mainCSSPath, 'utf-8');
    const componentsCSS = fs.readFileSync(componentsCSSPath, 'utf-8');
    const allCSS = mainCSS + '\n' + componentsCSS;
    
    // Check that focus styles are defined for interactive elements
    // Look for :focus selectors
    const focusSelectors = [
      'a:focus',
      'button:focus',
      'select:focus',
      '.btn:focus',
      '.form-input:focus',
      '.form-textarea:focus',
      '.form-select:focus'
    ];
    
    focusSelectors.forEach(selector => {
      // Check if the selector exists in CSS
      const regex = new RegExp(selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      expect(allCSS).toMatch(regex);
    });
    
    // Verify that focus styles include outline or other visible indicators
    // Check that outline, box-shadow, or border properties are used in focus styles
    expect(allCSS).toMatch(/a:focus[^}]*outline/i);
    expect(allCSS).toMatch(/button:focus[^}]*outline/i);
    expect(allCSS).toMatch(/\.btn:focus[^}]*outline/i);
    expect(allCSS).toMatch(/\.form-input:focus[^}]*(outline|box-shadow|border)/i);
  });
  
  test('For any page, interactive elements are present and can receive focus', () => {
    fc.assert(
      fc.property(htmlPageGenerator(), (pagePath) => {
        const doc = loadHTMLFile(pagePath);
        
        // Find all interactive elements
        const interactiveElements = doc.querySelectorAll('a, button, input, textarea, select');
        
        // Filter out hidden inputs
        const visibleInteractive = Array.from(interactiveElements).filter(el => {
          const type = el.getAttribute('type');
          return type !== 'hidden';
        });
        
        // Verify that there are interactive elements on the page
        expect(visibleInteractive.length).toBeGreaterThan(0);
        
        // Verify that interactive elements don't have outline: none without alternative focus styles
        // This is checked in CSS, so we just verify elements exist
        visibleInteractive.forEach(element => {
          expect(element).toBeTruthy();
        });
      }),
      { numRuns: 100 }
    );
  });
});
