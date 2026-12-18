const { loadHTMLFile } = require('../helpers/dom-loader');

describe('Homepage Content Tests', () => {
  let document;

  beforeAll(() => {
    document = loadHTMLFile('index.html');
  });

  describe('Hero Section', () => {
    test('contains business name and value proposition', () => {
      const hero = document.querySelector('.hero');
      expect(hero).toBeTruthy();

      const h1 = hero.querySelector('h1');
      expect(h1).toBeTruthy();
      expect(h1.textContent).toBeTruthy();
      expect(h1.textContent.length).toBeGreaterThan(0);

      const subheadline = hero.querySelector('.hero-subheadline');
      expect(subheadline).toBeTruthy();
      expect(subheadline.textContent).toBeTruthy();
      expect(subheadline.textContent.length).toBeGreaterThan(0);
    });
  });

  describe('Service Cards', () => {
    test('are present with links', () => {
      const serviceCards = document.querySelectorAll('.service-card');
      expect(serviceCards.length).toBeGreaterThan(0);

      serviceCards.forEach(card => {
        const link = card.querySelector('a');
        expect(link).toBeTruthy();
        expect(link.getAttribute('href')).toBeTruthy();
      });
    });
  });

  describe('Testimonials Section', () => {
    test('has at least 3 testimonials', () => {
      const testimonials = document.querySelectorAll('.testimonial-card');
      expect(testimonials.length).toBeGreaterThanOrEqual(3);

      testimonials.forEach(testimonial => {
        const clientPhoto = testimonial.querySelector('.client-photo');
        expect(clientPhoto).toBeTruthy();

        const clientName = testimonial.querySelector('.client-name');
        expect(clientName).toBeTruthy();
        expect(clientName.textContent).toBeTruthy();

        const testimonialText = testimonial.querySelector('.testimonial-text');
        expect(testimonialText).toBeTruthy();
        expect(testimonialText.textContent).toBeTruthy();
      });
    });
  });

  describe('CTA Button', () => {
    test('is present and links correctly', () => {
      const hero = document.querySelector('.hero');
      const ctaButton = hero.querySelector('.btn-primary');
      
      expect(ctaButton).toBeTruthy();
      expect(ctaButton.getAttribute('href')).toBeTruthy();
      expect(ctaButton.textContent).toBeTruthy();
    });
  });

  describe('Resources Section', () => {
    test('displays 3-5 books', () => {
      const resourceCards = document.querySelectorAll('.resource-card');
      expect(resourceCards.length).toBeGreaterThanOrEqual(3);
      expect(resourceCards.length).toBeLessThanOrEqual(5);

      resourceCards.forEach(card => {
        const coverImage = card.querySelector('img');
        expect(coverImage).toBeTruthy();

        const title = card.querySelector('h3');
        expect(title).toBeTruthy();
        expect(title.textContent).toBeTruthy();

        const author = card.querySelector('.author');
        expect(author).toBeTruthy();
        expect(author.textContent).toBeTruthy();

        const purchaseLink = card.querySelector('a[target="_blank"]');
        expect(purchaseLink).toBeTruthy();
        expect(purchaseLink.getAttribute('href')).toBeTruthy();
      });
    });
  });
});
