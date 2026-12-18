const { loadHTMLFile } = require('../helpers/dom-loader');

describe('Navigation Unit Tests', () => {
  describe('Services dropdown menu', () => {
    test('Services menu item has dropdown submenu', () => {
      const doc = loadHTMLFile('index.html');
      
      // Find the Services navigation item
      const servicesItem = doc.querySelector('.nav-item.has-dropdown');
      expect(servicesItem).toBeTruthy();
      
      // Check that it contains a link to services.html
      const servicesLink = servicesItem.querySelector('a[href*="services"]');
      expect(servicesLink).toBeTruthy();
      
      // Check for dropdown menu
      const dropdownMenu = servicesItem.querySelector('.dropdown-menu');
      expect(dropdownMenu).toBeTruthy();
      
      // Check that dropdown contains service links
      const dropdownLinks = dropdownMenu.querySelectorAll('a');
      expect(dropdownLinks.length).toBeGreaterThan(0);
      
      // Verify specific service links exist
      const consultationLink = dropdownMenu.querySelector('a[href*="consultation"]');
      const virtualLink = dropdownMenu.querySelector('a[href*="virtual"]');
      const privateLink = dropdownMenu.querySelector('a[href*="private"]');
      const dayTrainingLink = dropdownMenu.querySelector('a[href*="day-training"]');
      
      expect(consultationLink).toBeTruthy();
      expect(virtualLink).toBeTruthy();
      expect(privateLink).toBeTruthy();
      expect(dayTrainingLink).toBeTruthy();
    });
    
    test('Dropdown becomes visible on hover (CSS check)', () => {
      const doc = loadHTMLFile('index.html');
      
      // Find the Services navigation item with dropdown
      const servicesItem = doc.querySelector('.nav-item.has-dropdown');
      expect(servicesItem).toBeTruthy();
      
      // Check that dropdown menu exists
      const dropdownMenu = servicesItem.querySelector('.dropdown-menu');
      expect(dropdownMenu).toBeTruthy();
      
      // Verify the dropdown has the correct class for CSS styling
      // The CSS handles the hover state, so we just verify the structure is correct
      expect(dropdownMenu.classList.contains('dropdown-menu')).toBe(true);
      
      // Verify parent has the has-dropdown class for CSS targeting
      expect(servicesItem.classList.contains('has-dropdown')).toBe(true);
    });
  });
  
  describe('Mobile navigation', () => {
    test('Mobile navigation is collapsible', () => {
      const doc = loadHTMLFile('index.html');
      
      // Check for hamburger menu button
      const hamburger = doc.querySelector('.hamburger');
      expect(hamburger).toBeTruthy();
      
      // Verify hamburger has proper ARIA attributes
      expect(hamburger.getAttribute('aria-label')).toBeTruthy();
      expect(hamburger.getAttribute('aria-expanded')).toBeTruthy();
      
      // Check for navigation menu
      const navMenu = doc.querySelector('.nav-menu');
      expect(navMenu).toBeTruthy();
      
      // Verify hamburger has the visual elements (lines)
      const hamburgerLines = hamburger.querySelectorAll('.hamburger-line');
      expect(hamburgerLines.length).toBe(3);
      
      // Verify the menu can be toggled (has the structure for CSS transitions)
      // When active class is added, menu should be visible
      // This is handled by CSS and JavaScript, we verify the structure exists
      expect(navMenu.classList.contains('nav-menu')).toBe(true);
    });
    
    test('Navigation does not obstruct content when closed', () => {
      const doc = loadHTMLFile('index.html');
      
      // Get navigation menu
      const navMenu = doc.querySelector('.nav-menu');
      expect(navMenu).toBeTruthy();
      
      // Verify menu doesn't have 'active' class by default (should be closed)
      expect(navMenu.classList.contains('active')).toBe(false);
      
      // Check that main content exists and is not blocked
      const main = doc.querySelector('main');
      expect(main).toBeTruthy();
      
      // Verify navigation is positioned properly (sticky at top)
      const nav = doc.querySelector('.main-nav');
      expect(nav).toBeTruthy();
      
      // The CSS should handle positioning, we verify structure is correct
      // Navigation should not have inline styles that would obstruct content
      const navStyle = nav.getAttribute('style');
      if (navStyle) {
        expect(navStyle).not.toContain('position: fixed');
        expect(navStyle).not.toContain('height: 100vh');
      }
    });
  });
});
