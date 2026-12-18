/**
 * Navigation functionality for dog training website
 * Handles mobile menu toggle, dropdown interactions, and active page highlighting
 */

(function() {
    'use strict';
    
    // Initialize navigation when DOM is ready
    document.addEventListener('DOMContentLoaded', initNavigation);
    
    function initNavigation() {
        const hamburger = document.querySelector('.hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const dropdownItems = document.querySelectorAll('.has-dropdown');
        
        // Initialize mobile menu toggle
        initMobileMenu(hamburger, navMenu);
        
        // Initialize dropdown behavior
        initDropdowns(dropdownItems);
        
        // Set active page highlighting
        setActivePage();
        
        // Handle window resize to close mobile menu
        handleResize(hamburger, navMenu, dropdownItems);
    }
    
    /**
     * Initialize mobile hamburger menu toggle functionality
     * @param {HTMLElement} hamburger - The hamburger button element
     * @param {HTMLElement} navMenu - The navigation menu element
     */
    function initMobileMenu(hamburger, navMenu) {
        if (!hamburger || !navMenu) return;
        
        hamburger.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMobileMenu(hamburger, navMenu);
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.main-nav') && navMenu.classList.contains('active')) {
                closeMobileMenu(hamburger, navMenu);
            }
        });
        
        // Prevent menu from closing when clicking inside it
        navMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }
    
    /**
     * Toggle mobile menu open/close with smooth transitions
     * @param {HTMLElement} hamburger - The hamburger button element
     * @param {HTMLElement} navMenu - The navigation menu element
     */
    function toggleMobileMenu(hamburger, navMenu) {
        const isActive = navMenu.classList.contains('active');
        
        if (isActive) {
            closeMobileMenu(hamburger, navMenu);
        } else {
            openMobileMenu(hamburger, navMenu);
        }
    }
    
    /**
     * Open mobile menu
     * @param {HTMLElement} hamburger - The hamburger button element
     * @param {HTMLElement} navMenu - The navigation menu element
     */
    function openMobileMenu(hamburger, navMenu) {
        navMenu.classList.add('active');
        hamburger.classList.add('active');
        hamburger.setAttribute('aria-expanded', 'true');
    }
    
    /**
     * Close mobile menu
     * @param {HTMLElement} hamburger - The hamburger button element
     * @param {HTMLElement} navMenu - The navigation menu element
     */
    function closeMobileMenu(hamburger, navMenu) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        
        // Close any open dropdowns
        const openDropdowns = document.querySelectorAll('.has-dropdown.active');
        openDropdowns.forEach(dropdown => dropdown.classList.remove('active'));
    }
    
    /**
     * Initialize dropdown menu behavior
     * @param {NodeList} dropdownItems - Collection of dropdown menu items
     */
    function initDropdowns(dropdownItems) {
        // Touch devices have no hover, so a CSS :hover dropdown never opens for
        // them. On the desktop layout we let the first tap reveal the menu and a
        // second tap follow the link.
        const hoverNone = window.matchMedia('(hover: none)');

        dropdownItems.forEach(item => {
            item.addEventListener('click', function(e) {
                const link = e.target.closest('a');
                const isParent = link && link.parentElement === this;
                // Dropdown child links always navigate normally.
                if (!isParent) return;

                if (window.innerWidth <= 768) {
                    // Mobile menu: tap toggles the sub-list open/closed.
                    e.preventDefault();
                    this.classList.toggle('active');
                } else if (hoverNone.matches) {
                    // Desktop layout on a touch device: first tap opens, second
                    // tap (menu already open) is allowed to navigate.
                    if (!this.classList.contains('open')) {
                        e.preventDefault();
                        dropdownItems.forEach(d => { if (d !== this) d.classList.remove('open'); });
                        this.classList.add('open');
                    }
                }
            });

            // Desktop: hover is handled by CSS, but we can add keyboard support
            const parentLink = item.querySelector('a');
            if (parentLink) {
                parentLink.addEventListener('keydown', function(e) {
                    // Open dropdown on Enter or Space when focused
                    if (e.key === 'Enter' || e.key === ' ') {
                        if (window.innerWidth <= 768) {
                            e.preventDefault();
                            item.classList.toggle('active');
                        }
                    }
                });
            }
        });

        // Tapping anywhere outside an open desktop dropdown closes it.
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.has-dropdown')) {
                dropdownItems.forEach(d => d.classList.remove('open'));
            }
        });
    }
    
    /**
     * Set active page highlighting based on current URL
     */
    function setActivePage() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navItems = document.querySelectorAll('.nav-item');
        
        // Remove any existing active classes
        navItems.forEach(item => item.classList.remove('active'));
        
        // Find and highlight the current page
        navItems.forEach(item => {
            const link = item.querySelector('a');
            if (link) {
                const linkPage = link.getAttribute('href');
                
                // Check if this link matches the current page
                if (linkPage === currentPage || 
                    (currentPage === '' && linkPage === 'index.html') ||
                    (currentPage === 'index.html' && linkPage === '/')) {
                    item.classList.add('active');
                }
                
                // Also check dropdown items for service pages
                const dropdownLinks = item.querySelectorAll('.dropdown-menu a');
                dropdownLinks.forEach(dropdownLink => {
                    const dropdownPage = dropdownLink.getAttribute('href');
                    if (dropdownPage === currentPage) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }
    
    /**
     * Handle window resize events
     * @param {HTMLElement} hamburger - The hamburger button element
     * @param {HTMLElement} navMenu - The navigation menu element
     * @param {NodeList} dropdownItems - Collection of dropdown menu items
     */
    function handleResize(hamburger, navMenu, dropdownItems) {
        let resizeTimer;
        
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function() {
                // Layout changed – clear any open desktop-touch dropdowns.
                dropdownItems.forEach(item => item.classList.remove('open'));
                // Close mobile menu when resizing to desktop
                if (window.innerWidth > 768) {
                    if (navMenu && navMenu.classList.contains('active')) {
                        closeMobileMenu(hamburger, navMenu);
                    }
                    
                    // Remove active class from dropdowns on desktop
                    dropdownItems.forEach(item => item.classList.remove('active'));
                }
            }, 250);
        });
    }
})();
