# Design Document

## Overview

This design document outlines the architecture and implementation approach for a professional dog training business website. The website will be built as a static, multi-page site using HTML5, CSS3, and vanilla JavaScript. The design prioritizes simplicity, performance, and maintainability while delivering a professional user experience across all devices.

The website will consist of multiple interconnected pages (Home, Services, About, Contact) with a consistent navigation structure and visual design. The architecture follows a traditional multi-page application (MPA) pattern where each page is a separate HTML document, making the site easy to host, maintain, and optimize for search engines.

## Architecture

### High-Level Architecture

The website follows a client-side static architecture with the following characteristics:

- **Static HTML Pages**: Each page is a standalone HTML document
- **Shared Components**: Common elements (header, footer, navigation) are duplicated across pages for simplicity
- **CSS Architecture**: Modular CSS with a main stylesheet and optional page-specific styles
- **JavaScript Enhancement**: Progressive enhancement with vanilla JavaScript for interactivity
- **Asset Management**: Organized folder structure for images, styles, and scripts

### Technology Stack

- **HTML5**: Semantic markup for content structure
- **CSS3**: Styling with Flexbox and Grid for layouts, media queries for responsiveness
- **Vanilla JavaScript**: Client-side interactivity without framework dependencies
- **Form Handling**: Client-side validation with server-side submission (via FormSubmit or similar service)
- **Image Optimization**: WebP format with fallbacks, lazy loading for performance

### Directory Structure

```
/
├── index.html                 # Homepage
├── services.html              # Services overview
├── consultation.html          # Consultation service page
├── virtual-lessons.html       # Virtual lessons service page
├── private-lessons.html       # Private lessons service page
├── day-training.html          # Day training service page
├── about.html                 # About the trainer
├── contact.html               # Contact page with form
├── css/
│   ├── main.css              # Main stylesheet
│   ├── responsive.css        # Media queries
│   └── components.css        # Reusable component styles
├── js/
│   ├── navigation.js         # Mobile menu and navigation
│   ├── form-validation.js    # Contact form validation
│   └── utils.js              # Utility functions
├── images/
│   ├── logo.png
│   ├── hero/
│   ├── services/
│   ├── testimonials/
│   ├── about/
│   └── resources/
└── assets/
    └── icons/                # Social media and UI icons
```

## Components and Interfaces

### 1. Navigation Component

The navigation component appears on all pages and provides consistent site-wide navigation.

**Structure:**
- Logo/brand name (links to homepage)
- Primary navigation menu (Home, Services, About, Contact)
- Services dropdown submenu
- Mobile hamburger menu toggle

**Behavior:**
- Desktop: Horizontal menu with hover-activated dropdown for Services
- Mobile: Hamburger icon that toggles a slide-in or dropdown menu
- Active page indication through CSS class
- Smooth transitions for menu interactions

**Interface:**
```javascript
// Navigation state management
const Navigation = {
  isOpen: false,
  toggle: function() { /* toggle mobile menu */ },
  close: function() { /* close mobile menu */ },
  setActive: function(pageName) { /* highlight current page */ }
};
```

### 2. Hero Section Component

Large visual section at the top of pages with headline, subheadline, and call-to-action.

**Structure:**
- Background image or color
- Headline text (H1)
- Subheadline or description
- Primary CTA button
- Optional secondary CTA

**Variants:**
- Homepage hero: Full-height with centered content
- Page hero: Reduced height with page title

### 3. Service Card Component

Reusable card for displaying service information.

**Structure:**
- Service icon or image
- Service title
- Brief description
- "Learn More" link
- Optional pricing indicator

**Usage:**
- Homepage: Grid of service cards
- Services page: Detailed service cards with more information

### 4. Testimonial Component

Displays client reviews and feedback.

**Structure:**
- Client photo (circular avatar)
- Client name
- Testimonial text
- Optional rating or date

**Layout:**
- Homepage: Carousel or grid of 3 testimonials
- Responsive: Single column on mobile, multi-column on desktop

### 5. Contact Form Component

Interactive form for user inquiries.

**Structure:**
- Form fields: Name (text), Email (email), Phone (tel), Message (textarea)
- Submit button
- Validation indicators
- Success/error message display

**Validation Rules:**
- Name: Required, minimum 2 characters
- Email: Required, valid email format
- Phone: Optional, valid phone format if provided
- Message: Required, minimum 10 characters

**Interface:**
```javascript
const ContactForm = {
  validate: function(formData) { 
    // Returns { isValid: boolean, errors: object }
  },
  submit: function(formData) {
    // Handles form submission
  },
  showSuccess: function() { /* Display success message */ },
  showError: function(message) { /* Display error message */ }
};
```

### 6. Resource Card Component

Displays recommended books and resources.

**Structure:**
- Book cover image
- Book title
- Author name
- External link to purchase
- "View on Amazon" button

**Behavior:**
- Links open in new tab (target="_blank" with rel="noopener noreferrer")
- Hover effects for interactivity

### 7. Footer Component

Consistent footer across all pages.

**Structure:**
- Business contact information (phone, email, address)
- Social media links (Facebook, Instagram)
- Quick links to main pages
- Copyright notice

## Data Models

### Page Content Model

Each page follows a consistent content structure:

```javascript
{
  meta: {
    title: string,           // Page title for <title> tag
    description: string,     // Meta description for SEO
    canonical: string,       // Canonical URL
    ogImage: string         // Open Graph image for social sharing
  },
  hero: {
    headline: string,
    subheadline: string,
    backgroundImage: string,
    ctaText: string,
    ctaLink: string
  },
  content: {
    sections: [             // Array of content sections
      {
        type: string,       // 'text', 'cards', 'testimonials', etc.
        heading: string,
        body: string,
        items: []          // For lists, cards, etc.
      }
    ]
  }
}
```

### Service Model

```javascript
{
  id: string,
  name: string,
  slug: string,              // URL-friendly name
  shortDescription: string,
  fullDescription: string,
  benefits: string[],
  pricing: {
    amount: number,
    unit: string,            // 'per session', 'per package', etc.
    details: string
  },
  includes: string[],
  duration: string,
  image: string
}
```

### Testimonial Model

```javascript
{
  id: string,
  clientName: string,
  clientPhoto: string,
  testimonialText: string,
  date: string,
  rating: number            // Optional 1-5 rating
}
```

### Resource Model

```javascript
{
  id: string,
  title: string,
  author: string,
  coverImage: string,
  purchaseLink: string,
  description: string
}
```

### Contact Form Submission Model

```javascript
{
  name: string,
  email: string,
  phone: string,            // Optional
  message: string,
  timestamp: string,
  source: string            // Which page the form was submitted from
}
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


### Property Reflection

After reviewing all testable properties from the prework analysis, several redundancies were identified:

- Properties 7.3, 9.3, and 12.4 all test that images have alt text - these can be combined into a single comprehensive property
- Properties about page structure (navigation, footer) appear across multiple requirements and can be consolidated
- Form validation properties can be combined into a more comprehensive validation property

The following properties represent the unique, non-redundant set of correctness guarantees:

Property 1: All pages have complete navigation
*For any* HTML page in the website, the page should contain a navigation element with links to Home, Services, About, and Contact pages, and all links should point to existing pages.
**Validates: Requirements 2.1, 2.2**

Property 2: Navigation indicates active page
*For any* page, the navigation menu should have an active state indicator on the menu item corresponding to that page.
**Validates: Requirements 2.5**

Property 3: Mobile responsive navigation
*For any* page at mobile viewport width (≤768px), the navigation should display a hamburger menu toggle and the full menu should be hidden by default.
**Validates: Requirements 2.3**

Property 4: Service pages have required content
*For any* service page, the page should contain elements for service name, description, benefits, pricing information, what's included, and a call-to-action button.
**Validates: Requirements 3.1, 3.2, 3.3, 3.4**

Property 5: Form validation prevents invalid submission
*For any* combination of form field values where required fields (name, email, message) are missing or invalid, the form validation should prevent submission and display error indicators for the invalid fields.
**Validates: Requirements 4.3**

Property 6: Mobile single-column layout
*For any* page at mobile viewport width (≤768px), the content should be displayed in a single-column layout without horizontal scrolling.
**Validates: Requirements 6.1, 6.2**

Property 7: Touch-friendly interactive elements
*For any* interactive element (button, link, form input), the element should have minimum dimensions of 44x44 pixels to ensure touch-friendly targets.
**Validates: Requirements 6.3**

Property 8: Images scale on mobile
*For any* image element, the image should have CSS properties that prevent it from exceeding the viewport width on mobile devices.
**Validates: Requirements 6.4**

Property 9: Images have alt text
*For any* img element across all pages, the element should have a non-empty alt attribute providing descriptive text.
**Validates: Requirements 7.3, 9.3, 12.4**

Property 10: Images maintain aspect ratio
*For any* image element, the CSS should preserve the image's aspect ratio without distortion (no explicit width and height that would stretch the image).
**Validates: Requirements 7.5**

Property 11: Image file size optimization
*For any* image file, the file size should be under 500KB to ensure fast loading.
**Validates: Requirements 7.2**

Property 12: CSS and JS files are minified
*For any* CSS or JavaScript file, the file should be minified (no unnecessary whitespace, comments removed) to minimize file size.
**Validates: Requirements 8.2**

Property 13: Images use optimized formats
*For any* image file, the file should use modern optimized formats (WebP, AVIF) with fallbacks for older browsers.
**Validates: Requirements 8.3**

Property 14: Pages have SEO meta tags
*For any* HTML page, the page should contain a title tag, meta description tag, and canonical link tag.
**Validates: Requirements 9.1, 9.5**

Property 15: Semantic heading hierarchy
*For any* HTML page, the heading elements should follow proper hierarchy (single h1, h2s nested under h1, h3s nested under h2s, etc.) without skipping levels.
**Validates: Requirements 9.2**

Property 16: Open Graph tags present
*For any* HTML page, the page should contain Open Graph meta tags (og:title, og:description, og:image, og:url) for social media sharing.
**Validates: Requirements 9.4**

Property 17: Footer has social media links
*For any* page, the footer should contain links to Facebook and Instagram with target="_blank" and rel="noopener noreferrer" attributes.
**Validates: Requirements 10.1, 10.2, 10.5**

Property 18: Social media links have hover states
*For any* social media link, the link should have CSS hover styles defined to provide visual feedback.
**Validates: Requirements 10.4**

Property 19: Resource books have complete information
*For any* book item in the resources section, the item should contain a cover image, title, author, and external purchase link with target="_blank".
**Validates: Requirements 11.2, 11.3, 11.4**

Property 20: Interactive elements are keyboard accessible
*For any* interactive element (links, buttons, form inputs), the element should be accessible via keyboard navigation (proper tab order, no negative tabindex on interactive elements).
**Validates: Requirements 12.1**

Property 21: Form fields have labels
*For any* form input element, the input should have an associated label element or aria-label attribute.
**Validates: Requirements 12.2**

Property 22: Text has sufficient contrast
*For any* text element, the color contrast ratio between text and background should meet WCAG AA standards (4.5:1 for normal text, 3:1 for large text).
**Validates: Requirements 12.3**

Property 23: Interactive elements have visible focus
*For any* interactive element, the element should have visible CSS focus styles (outline or custom focus indicator) when focused.
**Validates: Requirements 12.5**

## Error Handling

### Form Validation Errors

The contact form implements client-side validation with clear error messaging:

**Validation Errors:**
- Empty required field: "This field is required"
- Invalid email format: "Please enter a valid email address"
- Invalid phone format: "Please enter a valid phone number"

**Error Display:**
- Inline error messages below each field
- Red border on invalid fields
- Error summary at top of form (optional)
- Errors clear when user corrects the field

### Missing Images

When images fail to load:
- Alt text displays in place of image
- Broken image icon suppressed via CSS
- Placeholder background color shows image dimensions

### JavaScript Disabled

The website maintains core functionality without JavaScript:
- All pages accessible via standard HTML links
- Forms submit via standard HTML form submission
- Navigation works with CSS-only dropdown (desktop)
- Mobile navigation degrades to always-visible menu

### Browser Compatibility

Fallbacks for older browsers:
- WebP images with JPG/PNG fallbacks using `<picture>` element
- CSS Grid with Flexbox fallback
- Modern CSS features with vendor prefixes
- Polyfills for essential JavaScript features (if needed)

### 404 Errors

Custom 404 page provides:
- Clear message that page doesn't exist
- Link back to homepage
- Search functionality (optional)
- List of main pages

## Testing Strategy

The website will be tested using a dual approach combining unit tests for specific examples and property-based tests for universal properties.

### Unit Testing

Unit tests will verify specific examples and edge cases:

**Homepage Content Tests:**
- Hero section contains business name and value proposition
- Service overview section displays service cards with links
- Testimonials section contains at least 3 testimonials with names and photos
- CTA button for consultations is present and links correctly
- Resources section displays 3-5 books with covers and purchase links

**Contact Form Tests:**
- Form contains all required fields (name, email, phone, message)
- Submit button is present
- Alternative contact methods (phone, email) are displayed
- Success message displays after valid submission

**About Page Tests:**
- Biography section is present
- Certifications section is present
- Trainer photo is displayed
- Philosophy section is present
- Experience and specializations are listed

**Navigation Tests:**
- Services dropdown appears on hover
- Mobile hamburger menu toggles correctly
- Social media links in footer point to Facebook and Instagram

**Resources Tests:**
- Resources section displays at least 3 books
- Homepage includes lazy loading for below-fold images

### Property-Based Testing

Property-based tests will verify universal properties across all inputs using a JavaScript property testing library. We will use **fast-check** as our property-based testing library for JavaScript.

Each property-based test will be configured to run a minimum of 100 iterations to ensure thorough coverage of the input space.

**Test Generators:**

We'll create smart generators that produce valid test inputs:

```javascript
// Generator for all HTML pages in the site
const htmlPageGenerator = fc.constantFrom(
  'index.html',
  'services.html',
  'consultation.html',
  'virtual-lessons.html',
  'private-lessons.html',
  'day-training.html',
  'about.html',
  'contact.html'
);

// Generator for viewport widths
const viewportWidthGenerator = fc.integer({ min: 320, max: 1920 });

// Generator for form field combinations
const formDataGenerator = fc.record({
  name: fc.option(fc.string({ minLength: 0, maxLength: 100 })),
  email: fc.option(fc.emailAddress()),
  phone: fc.option(fc.string()),
  message: fc.option(fc.string({ minLength: 0, maxLength: 1000 }))
});
```

**Property-Based Test Implementation:**

Each correctness property will be implemented as a single property-based test with explicit tagging:

```javascript
// Example property test structure
test('Property 1: All pages have complete navigation', () => {
  fc.assert(
    fc.property(htmlPageGenerator, (pagePath) => {
      const dom = loadHTMLFile(pagePath);
      const nav = dom.querySelector('nav');
      
      expect(nav).toBeTruthy();
      expect(nav.querySelector('a[href*="index"]')).toBeTruthy();
      expect(nav.querySelector('a[href*="services"]')).toBeTruthy();
      expect(nav.querySelector('a[href*="about"]')).toBeTruthy();
      expect(nav.querySelector('a[href*="contact"]')).toBeTruthy();
      
      // Verify all links point to existing files
      const links = nav.querySelectorAll('a');
      links.forEach(link => {
        const href = link.getAttribute('href');
        expect(fileExists(href)).toBe(true);
      });
    }),
    { numRuns: 100 }
  );
});
```

**Property Test Tags:**

Each property-based test will include a comment tag in this format:
```javascript
/**
 * Feature: dog-training-website, Property 1: All pages have complete navigation
 * Validates: Requirements 2.1, 2.2
 */
```

**Test Organization:**

```
tests/
├── unit/
│   ├── homepage.test.js
│   ├── contact-form.test.js
│   ├── about-page.test.js
│   └── navigation.test.js
├── properties/
│   ├── navigation.properties.test.js
│   ├── responsive.properties.test.js
│   ├── accessibility.properties.test.js
│   ├── seo.properties.test.js
│   └── images.properties.test.js
└── helpers/
    ├── dom-loader.js
    ├── generators.js
    └── assertions.js
```

### Manual Testing

Manual testing checklist:
- Visual regression testing across browsers (Chrome, Firefox, Safari, Edge)
- Responsive testing at various breakpoints (320px, 768px, 1024px, 1920px)
- Accessibility testing with screen readers (NVDA, JAWS, VoiceOver)
- Performance testing with Lighthouse
- Cross-device testing (iOS, Android)

### Testing Tools

- **Jest**: Test runner for unit and property tests
- **fast-check**: Property-based testing library
- **JSDOM**: DOM manipulation for testing HTML
- **Lighthouse CI**: Automated performance and accessibility testing
- **axe-core**: Accessibility testing
- **HTML Validator**: W3C HTML validation

## Performance Considerations

### Image Optimization

- Use WebP format with JPG/PNG fallbacks
- Implement lazy loading for below-fold images
- Serve responsive images using `srcset` and `sizes` attributes
- Compress images to balance quality and file size (target: <500KB per image)
- Use appropriate image dimensions (don't serve oversized images)

### CSS Optimization

- Minify CSS files
- Combine CSS files where appropriate
- Use CSS Grid and Flexbox for layouts (avoid heavy frameworks)
- Implement critical CSS inline for above-the-fold content
- Defer non-critical CSS

### JavaScript Optimization

- Minify JavaScript files
- Load scripts with `defer` or `async` attributes
- Minimize JavaScript dependencies (use vanilla JS where possible)
- Implement code splitting if needed

### Caching Strategy

- Set appropriate cache headers for static assets
- Use versioned filenames for cache busting (e.g., `main.v1.2.css`)
- Implement service worker for offline functionality (optional enhancement)

### Loading Strategy

- Prioritize above-the-fold content
- Lazy load images below the fold
- Preload critical assets (fonts, hero images)
- Minimize render-blocking resources

## Deployment Considerations

### Hosting Options

The static website can be hosted on:
- **Netlify**: Free tier, automatic deployments, form handling
- **Vercel**: Free tier, excellent performance
- **GitHub Pages**: Free, simple deployment
- **AWS S3 + CloudFront**: Scalable, requires more setup
- **Traditional web hosting**: cPanel, FTP upload

### Form Handling

Since this is a static site, form submissions require a third-party service:
- **FormSubmit**: Free, no backend required
- **Formspree**: Free tier available
- **Netlify Forms**: Built-in if hosted on Netlify
- **Custom backend**: Node.js/PHP script if server access available

### Domain and SSL

- Register custom domain
- Configure DNS records
- Enable HTTPS/SSL (free with Let's Encrypt or hosting provider)

### Analytics

- Google Analytics for traffic tracking
- Hotjar or similar for user behavior analysis
- Form submission tracking

## Future Enhancements

Potential features for future iterations:

1. **Online Booking System**: Integrate calendar for appointment scheduling
2. **Blog/Articles**: Add content management for training tips and articles
3. **Photo Gallery**: Dedicated gallery page with lightbox functionality
4. **Video Content**: Embed training videos or testimonials
5. **Client Portal**: Login area for existing clients
6. **Live Chat**: Real-time chat support widget
7. **Multi-language Support**: Spanish translation option
8. **Email Newsletter**: Signup form and integration with email service
9. **Pricing Calculator**: Interactive tool to estimate training costs
10. **Progress Tracking**: Dashboard for clients to track their dog's training progress

## Accessibility Compliance

The website will comply with WCAG 2.1 Level AA standards:

- Semantic HTML structure
- Keyboard navigation support
- Screen reader compatibility
- Sufficient color contrast (4.5:1 minimum)
- Focus indicators on interactive elements
- Alt text for all images
- Form labels and error messages
- Responsive text sizing
- No content that flashes more than 3 times per second
- Skip navigation links for keyboard users

## Browser Support

Target browser support:
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile Safari (iOS 12+)
- Chrome Mobile (Android 8+)

Graceful degradation for older browsers with core functionality maintained.
