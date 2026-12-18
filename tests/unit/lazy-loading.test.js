const { loadHTMLFile } = require('../helpers/dom-loader');

describe('Lazy Loading Tests', () => {
  describe('Homepage', () => {
    let document;

    beforeAll(() => {
      document = loadHTMLFile('index.html');
    });

    test('below-fold images have lazy loading attributes', () => {
      // Service cards (below the fold)
      const serviceImages = document.querySelectorAll('.services-overview img');
      expect(serviceImages.length).toBeGreaterThan(0);
      
      serviceImages.forEach(img => {
        expect(img.getAttribute('loading')).toBe('lazy');
      });

      // Testimonial images (below the fold)
      const testimonialImages = document.querySelectorAll('.testimonials img');
      expect(testimonialImages.length).toBeGreaterThan(0);
      
      testimonialImages.forEach(img => {
        expect(img.getAttribute('loading')).toBe('lazy');
      });

      // Resource images (below the fold)
      const resourceImages = document.querySelectorAll('.resources img');
      expect(resourceImages.length).toBeGreaterThan(0);
      
      resourceImages.forEach(img => {
        expect(img.getAttribute('loading')).toBe('lazy');
      });
    });

    test('above-fold images do not have lazy loading', () => {
      // Logo should not be lazy loaded (above the fold)
      const logo = document.querySelector('.logo');
      expect(logo).toBeTruthy();
      expect(logo.getAttribute('loading')).not.toBe('lazy');
    });
  });

  describe('Services Page', () => {
    let document;

    beforeAll(() => {
      document = loadHTMLFile('services.html');
    });

    test('service card images have lazy loading attributes', () => {
      const serviceImages = document.querySelectorAll('.service-card img');
      expect(serviceImages.length).toBeGreaterThan(0);
      
      serviceImages.forEach(img => {
        expect(img.getAttribute('loading')).toBe('lazy');
      });
    });
  });

  describe('About Page', () => {
    let document;

    beforeAll(() => {
      document = loadHTMLFile('about.html');
    });

    test('trainer photo has lazy loading attribute', () => {
      const trainerPhoto = document.querySelector('.trainer-photo');
      expect(trainerPhoto).toBeTruthy();
      expect(trainerPhoto.getAttribute('loading')).toBe('lazy');
    });
  });
});
