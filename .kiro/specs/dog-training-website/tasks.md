# Implementation Plan

- [x] 1. Set up project structure and base HTML template
  - Create directory structure (css/, js/, images/, assets/)
  - Create base HTML template with semantic structure, meta tags, and common elements
  - Set up navigation and footer HTML that will be reused across pages
  - _Requirements: 2.1, 9.1, 9.2, 9.4, 9.5_

- [x] 1.1 Write property test for navigation structure
  - **Property 1: All pages have complete navigation**
  - **Validates: Requirements 2.1, 2.2**

- [x] 1.2 Write property test for SEO meta tags
  - **Property 14: Pages have SEO meta tags**
  - **Validates: Requirements 9.1, 9.5**

- [x] 1.3 Write property test for Open Graph tags
  - **Property 16: Open Graph tags present**
  - **Validates: Requirements 9.4**

- [x] 1.4 Write property test for heading hierarchy
  - **Property 15: Semantic heading hierarchy**
  - **Validates: Requirements 9.2**

- [x] 2. Implement core CSS architecture
  - Create main.css with CSS variables, reset styles, and typography
  - Implement components.css with reusable component styles (buttons, cards, forms)
  - Create responsive.css with mobile-first media queries
  - _Requirements: 6.1, 6.2, 12.3_

- [x] 2.1 Write property test for mobile responsive layout
  - **Property 6: Mobile single-column layout**
  - **Validates: Requirements 6.1, 6.2**

- [x] 2.2 Write property test for text contrast
  - **Property 22: Text has sufficient contrast**
  - **Validates: Requirements 12.3**

- [x] 3. Build homepage (index.html)
  - Create hero section with headline, subheadline, and CTA button
  - Implement services overview section with service cards and links
  - Add testimonials section with client photos, names, and testimonial text
  - Create resources section with book cards (cover images, titles, authors, purchase links)
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [x] 3.1 Write unit tests for homepage content
  - Test hero section contains business name and value proposition
  - Test service cards are present with links
  - Test testimonials section has at least 3 testimonials
  - Test CTA button is present and links correctly
  - Test resources section displays 3-5 books
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5_

- [x] 3.2 Write property test for resource books structure
  - **Property 19: Resource books have complete information**
  - **Validates: Requirements 11.2, 11.3, 11.4**

- [x] 4. Build service pages
  - Create services.html overview page with all services listed
  - Create consultation.html with service details, pricing, benefits, and CTA
  - Create virtual-lessons.html with service details, pricing, benefits, and CTA
  - Create private-lessons.html with service details, pricing, benefits, and CTA
  - Create day-training.html with service details, pricing, benefits, and CTA
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [x] 4.1 Write property test for service page structure
  - **Property 4: Service pages have required content**
  - **Validates: Requirements 3.1, 3.2, 3.3, 3.4**

- [x] 5. Build about page (about.html)
  - Create biography section with trainer background
  - Add certifications and qualifications section
  - Include professional trainer photo
  - Add training philosophy and approach section
  - Display years of experience and specializations
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 5.1 Write unit tests for about page content
  - Test biography section is present
  - Test certifications section is present
  - Test trainer photo is displayed
  - Test philosophy section is present
  - Test experience and specializations are listed
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_

- [x] 6. Build contact page (contact.html)
  - Create contact form with name, email, phone, and message fields
  - Add form labels and required field indicators
  - Include submit button
  - Display alternative contact methods (phone number, email address)
  - Add success/error message display area
  - _Requirements: 4.1, 4.5_

- [x] 6.1 Write unit tests for contact page content
  - Test form contains all required fields
  - Test submit button is present
  - Test alternative contact methods are displayed
  - _Requirements: 4.1, 4.5_

- [x] 6.2 Write property test for form field labels
  - **Property 21: Form fields have labels**
  - **Validates: Requirements 12.2**

- [x] 7. Implement navigation JavaScript
  - Create navigation.js with mobile menu toggle functionality
  - Implement hamburger menu open/close behavior
  - Add active page highlighting based on current URL
  - Ensure smooth transitions for menu interactions
  - _Requirements: 2.2, 2.3, 2.5_

- [x] 7.1 Write property test for mobile navigation
  - **Property 3: Mobile responsive navigation**
  - **Validates: Requirements 2.3**

- [x] 7.2 Write property test for active page indication
  - **Property 2: Navigation indicates active page**
  - **Validates: Requirements 2.5**

- [x] 7.3 Write unit test for services dropdown
  - Test Services menu item has dropdown submenu
  - Test dropdown becomes visible on hover
  - _Requirements: 2.4_

- [x] 8. Implement form validation JavaScript
  - Create form-validation.js with validation rules for each field
  - Implement real-time validation on field blur
  - Add validation on form submit with error highlighting
  - Display inline error messages for invalid fields
  - Show success message on valid submission
  - Prevent submission when validation fails
  - _Requirements: 4.3, 4.4_

- [x] 8.1 Write property test for form validation
  - **Property 5: Form validation prevents invalid submission**
  - **Validates: Requirements 4.3**

- [x] 8.2 Write unit test for form success message
  - Test success message displays after valid submission
  - _Requirements: 4.4_

- [x] 9. Implement responsive design and mobile optimization
  - Add mobile-specific styles for all pages
  - Ensure touch-friendly button and link sizes (44x44px minimum)
  - Implement collapsible mobile navigation
  - Test and adjust layouts at key breakpoints (320px, 768px, 1024px)
  - _Requirements: 6.1, 6.2, 6.3, 6.5_

- [x] 9.1 Write property test for touch targets
  - **Property 7: Touch-friendly interactive elements**
  - **Validates: Requirements 6.3**

- [x] 9.2 Write property test for mobile image scaling
  - **Property 8: Images scale on mobile**
  - **Validates: Requirements 6.4**

- [x] 9.3 Write unit test for mobile navigation
  - Test mobile navigation is collapsible
  - Test navigation doesn't obstruct content when closed
  - _Requirements: 6.5_

- [x] 10. Add and optimize images
  - Add logo image to navigation
  - Add hero section background images
  - Add service images for each service page
  - Add testimonial client photos (use placeholder avatars)
  - Add trainer photo for about page
  - Add book cover images for resources section
  - Optimize all images (compress, convert to WebP with fallbacks)
  - _Requirements: 7.1, 7.2, 7.3_

- [x] 10.1 Write property test for image alt text
  - **Property 9: Images have alt text**
  - **Validates: Requirements 7.3, 9.3, 12.4**

- [x] 10.2 Write property test for image aspect ratio
  - **Property 10: Images maintain aspect ratio**
  - **Validates: Requirements 7.5**

- [x] 10.3 Write property test for image file sizes
  - **Property 11: Image file size optimization**
  - **Validates: Requirements 7.2**

- [x] 10.4 Write property test for image formats
  - **Property 13: Images use optimized formats**
  - **Validates: Requirements 8.3**

- [x] 11. Implement lazy loading for images
  - Add loading="lazy" attribute to below-fold images
  - Implement intersection observer for progressive image loading
  - Test lazy loading behavior on homepage
  - _Requirements: 8.5_

- [x] 11.1 Write unit test for lazy loading
  - Test below-fold images have lazy loading attributes
  - _Requirements: 8.5_

- [x] 12. Add social media links and icons
  - Add social media icon images or SVGs to assets/icons/
  - Implement footer social media links (Facebook, Instagram)
  - Set links to open in new tab with proper security attributes
  - Add hover effects for social media links
  - _Requirements: 10.1, 10.2, 10.5_

- [x] 12.1 Write property test for footer social links
  - **Property 17: Footer has social media links**
  - **Validates: Requirements 10.1, 10.2, 10.5**

- [x] 12.2 Write property test for social link hover states
  - **Property 18: Social media links have hover states**
  - **Validates: Requirements 10.4**

- [x] 13. Implement accessibility features
  - Ensure all interactive elements are keyboard accessible
  - Add visible focus indicators to all interactive elements
  - Verify proper tab order throughout pages
  - Test with keyboard navigation (no mouse)
  - _Requirements: 12.1, 12.5_

- [x] 13.1 Write property test for keyboard accessibility
  - **Property 20: Interactive elements are keyboard accessible**
  - **Validates: Requirements 12.1**

- [x] 13.2 Write property test for focus indicators
  - **Property 23: Interactive elements have visible focus**
  - **Validates: Requirements 12.5**

- [x] 14. Optimize CSS and JavaScript files
  - Minify main.css, responsive.css, and components.css
  - Minify navigation.js, form-validation.js, and utils.js
  - Add version numbers to filenames for cache busting
  - Update HTML references to minified files
  - _Requirements: 8.2_

- [x] 14.1 Write property test for file minification
  - **Property 12: CSS and JS files are minified**
  - **Validates: Requirements 8.2**

- [ ] 15. Final integration and testing
  - Test all navigation links work correctly across all pages
  - Verify form submission works with FormSubmit or similar service
  - Test responsive behavior at all breakpoints
  - Validate HTML with W3C validator
  - Run Lighthouse audit for performance and accessibility
  - Cross-browser testing (Chrome, Firefox, Safari, Edge)
  - _Requirements: All_

- [ ] 15.1 Run all property-based tests
  - Execute full property test suite with 100 iterations each
  - Verify all 23 properties pass
  - _Requirements: All_

- [-] 15.2 Run all unit tests
  - Execute complete unit test suite
  - Verify all unit tests pass
  - _Requirements: All_
