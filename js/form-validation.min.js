/**
 * Form validation functionality for contact form
 * Handles real-time validation, error display, and form submission
 */

(function() {
    'use strict';
    
    // Validation rules
    const validationRules = {
        firstname: {
            required: true,
            minLength: 2,
            pattern: null,
            errorMessages: {
                required: 'First name is required',
                minLength: 'First name must be at least 2 characters'
            }
        },
        lastname: {
            required: true,
            minLength: 2,
            pattern: null,
            errorMessages: {
                required: 'Last name is required',
                minLength: 'Last name must be at least 2 characters'
            }
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            errorMessages: {
                required: 'Email is required',
                pattern: 'Please enter a valid email address'
            }
        },
        phone: {
            required: true,
            pattern: /^[\d\s\-\(\)\+]+$/,
            errorMessages: {
                required: 'Phone number is required',
                pattern: 'Please enter a valid phone number'
            }
        },
        message: {
            required: false,
            errorMessages: {}
        }
    };
    
    // Initialize form validation when DOM is ready
    document.addEventListener('DOMContentLoaded', initFormValidation);
    
    function initFormValidation() {
        const form = document.getElementById('contact-form');
        if (!form) return;
        
        const fields = form.querySelectorAll('input, textarea');
        
        // Add blur event listeners for real-time validation
        fields.forEach(field => {
            field.addEventListener('blur', function() {
                validateField(this);
            });
            
            // Clear error on input
            field.addEventListener('input', function() {
                clearFieldError(this);
                // Remove valid if field is emptied
                if (!this.value.trim()) {
                    this.classList.remove('valid');
                }
            });
        });
        
        // Add submit event listener
        form.addEventListener('submit', handleFormSubmit);
    }
    
    /**
     * Validate a single form field
     * @param {HTMLElement} field - The form field to validate
     * @returns {boolean} - True if valid, false otherwise
     */
    function validateField(field) {
        const fieldName = field.name;
        const fieldValue = field.value.trim();
        const rules = validationRules[fieldName];
        
        // No rules defined — just reflect whether the field has content
        if (!rules) {
            if (fieldValue) {
                field.classList.add('valid');
            } else {
                field.classList.remove('valid');
            }
            return true;
        }
        
        // Check required
        if (rules.required && !fieldValue) {
            showFieldError(field, rules.errorMessages.required);
            return false;
        }
        
        // Check minLength
        if (rules.minLength && fieldValue && fieldValue.length < rules.minLength) {
            showFieldError(field, rules.errorMessages.minLength);
            return false;
        }
        
        // Check pattern
        if (rules.pattern && fieldValue && !rules.pattern.test(fieldValue)) {
            showFieldError(field, rules.errorMessages.pattern);
            return false;
        }
        
        // Field is valid — show green only if it has content
        clearFieldError(field);
        if (fieldValue) {
            field.classList.add('valid');
        } else {
            field.classList.remove('valid');
        }
        return true;
    }
    
    /**
     * Show error message for a field
     * @param {HTMLElement} field - The form field
     * @param {string} message - The error message
     */
    function showFieldError(field, message) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;
        
        // Add error class to form group
        formGroup.classList.add('error');
        field.classList.add('error');
        field.classList.remove('valid');
        field.setAttribute('aria-invalid', 'true');
        
        // Remove existing error message if any
        let errorElement = formGroup.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'error-message';
            errorElement.setAttribute('role', 'alert');
            formGroup.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
    }
    
    /**
     * Clear error message for a field
     * @param {HTMLElement} field - The form field
     */
    function clearFieldError(field) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;
        
        formGroup.classList.remove('error');
        field.classList.remove('error');
        field.removeAttribute('aria-invalid');
        
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    /**
     * Handle form submission
     * @param {Event} e - The submit event
     */
    function handleFormSubmit(e) {
        e.preventDefault();
        console.log('Form submit triggered');
        
        const form = e.target;
        const fields = form.querySelectorAll('input, textarea');
        let isValid = true;
        
        // Validate all fields
        fields.forEach(field => {
            if (validationRules[field.name]) {
                const fieldValid = validateField(field);
                if (!fieldValid) {
                    isValid = false;
                }
            }
        });
        
        // Prevent submission if validation fails
        if (!isValid) {
            console.log('Validation failed');
            showFormMessage('Please correct the errors above before submitting.', 'error');
            // Focus on first error field
            const firstError = form.querySelector('.error input, .error textarea');
            if (firstError) {
                firstError.focus();
            }
            return false;
        }
        
        console.log('Validation passed, submitting to web3forms');
        
        // Disable submit button during submission
        const submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Sending...';
        }

        // Submit to web3forms via fetch
        const formData = new FormData(form);
        
        console.log('Sending fetch request...');
        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
        .then(res => {
            console.log('Response received:', res.status);
            return res.json();
        })
        .then(data => {
            console.log('Response data:', data);
            if (data.success) {
                console.log('Success! Showing popup');
                showPopup('success', '🐾 Message Sent!', 'Thanks for reaching out! I\'ll get back to you as soon as possible.');
                form.reset();
                clearAllErrors(form);
            } else {
                console.log('API returned success=false');
                showPopup('error', 'Something went wrong', 'Your message couldn\'t be sent. Please try again or email us at training@choicek9.com.');
            }
        })
        .catch((error) => {
            console.error('Fetch error:', error);
            showPopup('error', 'Connection Error', 'Couldn\'t reach the server. Please check your connection and try again, or email us at training@choicek9.com.');
        })
        .finally(() => {
            console.log('Request complete');
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = 'Submit Form';
            }
        });

        return false;
    }
    
    /**
     * Show form-level message (success or error)
     * @param {string} message - The message to display
     * @param {string} type - 'success' or 'error'
     */
    function showFormMessage(message, type) {
        const messageElement = document.getElementById('form-message');
        if (!messageElement) return;
        
        messageElement.textContent = message;
        messageElement.className = `form-message ${type}`;
        messageElement.style.display = 'block';
        
        // Auto-hide error messages after 5 seconds
        if (type === 'error') {
            setTimeout(() => {
                messageElement.style.display = 'none';
            }, 5000);
        }
    }
    
    /**
     * Show confirmation popup
     * @param {string} type - 'success' or 'error'
     * @param {string} title - Popup heading
     * @param {string} message - Popup body text
     */
    function showPopup(type, title, message) {
        console.log('showPopup called:', type, title, message);
        const popup = document.getElementById('form-popup');
        console.log('Popup element:', popup);
        if (!popup) {
            console.error('Popup element not found!');
            return;
        }

        const icon  = document.getElementById('popup-icon');
        const titleEl = document.getElementById('popup-title');
        const msgEl = document.getElementById('popup-message');
        const closeBtn = document.getElementById('popup-close');

        console.log('Popup elements:', {icon, titleEl, msgEl, closeBtn});

        icon.className  = 'form-popup-icon ' + type;
        icon.textContent = type === 'success' ? '✓' : '!';
        titleEl.textContent = title;
        msgEl.textContent   = message;

        popup.className = 'form-popup ' + (type === 'success' ? 'success-popup' : 'error-popup');
        popup.removeAttribute('aria-hidden');

        console.log('About to show popup with class:', popup.className);

        // Trigger animation on next frame
        requestAnimationFrame(() => {
            popup.classList.add('is-visible');
            console.log('Added is-visible class');
        });

        function closePopup() {
            popup.classList.remove('is-visible');
            popup.setAttribute('aria-hidden', 'true');
            closeBtn.removeEventListener('click', closePopup);
            popup.removeEventListener('click', backdropClose);
            document.removeEventListener('keydown', escClose);
        }

        function backdropClose(e) {
            if (e.target === popup || e.target.classList.contains('form-popup-backdrop')) closePopup();
        }

        function escClose(e) {
            if (e.key === 'Escape') closePopup();
        }

        closeBtn.addEventListener('click', closePopup);
        popup.addEventListener('click', backdropClose);
        document.addEventListener('keydown', escClose);
        closeBtn.focus();
    }
    
    /**
     * Clear all field errors in the form
     * @param {HTMLElement} form - The form element
     */
    function clearAllErrors(form) {
        const fields = form.querySelectorAll('input, textarea');
        fields.forEach(field => {
            clearFieldError(field);
            field.classList.remove('valid');
        });
        
        const messageElement = document.getElementById('form-message');
        if (messageElement) {
            messageElement.style.display = 'none';
        }
    }
    
    // Export for testing
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = {
            validateField,
            showFieldError,
            clearFieldError,
            handleFormSubmit,
            validationRules
        };
    }
})();
