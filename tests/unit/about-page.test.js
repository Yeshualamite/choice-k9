const { loadHTMLFile } = require('../helpers/dom-loader');

describe('About Page Content Tests', () => {
  let document;

  beforeAll(() => {
    document = loadHTMLFile('about.html');
  });

  describe('Biography Section', () => {
    test('is present', () => {
      const biographySection = document.querySelector('.biography-section');
      expect(biographySection).toBeTruthy();
      
      const biographyContent = biographySection.textContent;
      expect(biographyContent).toBeTruthy();
      expect(biographyContent.length).toBeGreaterThan(0);
    });
  });

  describe('Certifications Section', () => {
    test('is present', () => {
      const certificationsSection = document.querySelector('.certifications-section');
      expect(certificationsSection).toBeTruthy();
      
      const certificationsList = certificationsSection.querySelectorAll('li, .certification-item');
      expect(certificationsList.length).toBeGreaterThan(0);
    });
  });

  describe('Trainer Photo', () => {
    test('is displayed', () => {
      const trainerPhoto = document.querySelector('.trainer-photo');
      expect(trainerPhoto).toBeTruthy();
      expect(trainerPhoto.tagName).toBe('IMG');
      expect(trainerPhoto.getAttribute('src')).toBeTruthy();
      expect(trainerPhoto.getAttribute('alt')).toBeTruthy();
    });
  });

  describe('Philosophy Section', () => {
    test('is present', () => {
      const philosophySection = document.querySelector('.philosophy-section');
      expect(philosophySection).toBeTruthy();
      
      const philosophyContent = philosophySection.textContent;
      expect(philosophyContent).toBeTruthy();
      expect(philosophyContent.length).toBeGreaterThan(0);
    });
  });

  describe('Experience and Specializations', () => {
    test('are listed', () => {
      const experienceSection = document.querySelector('.experience-section');
      expect(experienceSection).toBeTruthy();
      
      const experienceContent = experienceSection.textContent;
      expect(experienceContent).toBeTruthy();
      expect(experienceContent.length).toBeGreaterThan(0);
      
      // Check for specializations
      const specializationsSection = document.querySelector('.specializations-section');
      expect(specializationsSection).toBeTruthy();
      
      const specializationsList = specializationsSection.querySelectorAll('li, .specialization-item');
      expect(specializationsList.length).toBeGreaterThan(0);
    });
  });
});
