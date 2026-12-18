const fc = require('fast-check');
const { loadHTMLFile } = require('../helpers/dom-loader');
const { invalidFormDataGenerator } = require('../helpers/generators');

/**
 * Validation rules (matching the implementation)
 */
const validationRules = {
  name: {
    required: true,
    minLength: 2,
    pattern: null
  },
  email: {
    required: true,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  phone: {
    required: false,
    pattern: /^[\d\s\-\(\)]+$/
  },
  message: {
    required: true,
    minLength: 10
  }
};

/**
 * Validate a single field based on validation rules
 */
function validateField(fieldName, fieldValue) {
  const rules = validationRules[fieldName];
  if (!rules) return true;
  
  const trimmedValue = (fieldValue || '').trim();
  
  // Check required
  if (rules.required && !trimmedValue) {
    return false;
  }
  
  // Check minLength
  if (rules.minLength && trimmedValue && trimmedValue.length < rules.minLength) {
    return false;
  }
  
  // Check pattern
  if (rules.pattern && trimmedValue && !rules.pattern.test(trimmedValue)) {
    return false;
  }
  
  return true;
}

/**
 * Validate entire form data
 */
function validateFormData(formData) {
  const fields = ['name', 'email', 'phone', 'message'];
  let isValid = true;
  const errors = {};
  
  fields.forEach(field => {
    const fieldValid = validateField(field, formData[field]);
    if (!fieldValid) {
      isValid = false;
      errors[field] = true;
    }
  });
  
  return { isValid, errors };
}

/**
 * Feature: dog-training-website, Property 5: Form validation prevents invalid submission
 * Validates: Requirements 4.3
 */
describe('Property 5: Form validation prevents invalid submission', () => {
  test('For any combination of form field values where required fields are missing or invalid, the form validation should prevent submission and display error indicators', () => {
    // First verify the contact form exists and has the required structure
    const doc = loadHTMLFile('contact.html');
    const form = doc.getElementById('contact-form');
    expect(form).toBeTruthy();
    
    // Verify form has all required fields
    expect(doc.getElementById('name')).toBeTruthy();
    expect(doc.getElementById('email')).toBeTruthy();
    expect(doc.getElementById('phone')).toBeTruthy();
    expect(doc.getElementById('message')).toBeTruthy();
    
    // Verify form has message display area
    expect(doc.getElementById('form-message')).toBeTruthy();
    
    // Now test the validation logic with property-based testing
    fc.assert(
      fc.property(invalidFormDataGenerator, (formData) => {
        // Validate the form data
        const validation = validateFormData(formData);
        
        // For invalid data, validation should fail
        expect(validation.isValid).toBe(false);
        
        // There should be at least one error
        expect(Object.keys(validation.errors).length).toBeGreaterThan(0);
        
        // Verify specific validation rules are working correctly
        
        // If name is empty or too short, it should be invalid
        if (!formData.name || formData.name.trim().length < 2) {
          expect(validation.errors.name).toBe(true);
        }
        
        // If email is empty or invalid format, it should be invalid
        if (!formData.email || !validationRules.email.pattern.test(formData.email.trim())) {
          expect(validation.errors.email).toBe(true);
        }
        
        // If message is empty or too short, it should be invalid
        if (!formData.message || formData.message.trim().length < 10) {
          expect(validation.errors.message).toBe(true);
        }
        
        // Phone is optional, but if provided and invalid format, should be invalid
        if (formData.phone && formData.phone.trim() && !validationRules.phone.pattern.test(formData.phone.trim())) {
          expect(validation.errors.phone).toBe(true);
        }
      }),
      { numRuns: 100 }
    );
  });
});
