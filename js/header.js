/**
 * Header/Navigation Template Manager
 * Centralizes header HTML generation across all pages
 */

const navigationData = {
    logo: {
        src: 'assets/logo/dark/transparent/IMG_20251130_003407_611.png',
        alt: 'Choice K9 Academy Logo',
        link: 'index.html'
    },
    menuItems: [
        {
            id: 'home',
            label: 'Home',
            link: 'index.html',
            pages: ['index.html', '']
        },
        {
            id: 'services',
            label: 'Services',
            link: 'services.html',
            hasDropdown: true,
            pages: ['services.html', 'consultation.html', 'virtual-lessons.html', 'private-lessons.html', 'day-training.html', 'scent-behavior.html'],
            dropdownItems: [
                { label: 'Consultation', link: 'consultation.html' },
                { label: 'Virtual Lessons', link: 'virtual-lessons.html' },
                { label: 'Private Lessons', link: 'private-lessons.html' },
                { label: 'Day Training', link: 'day-training.html' },
                { label: 'Scent & Behavior Class', link: 'scent-behavior.html' }
            ]
        },
        {
            id: 'academy',
            label: 'Academy',
            link: 'lifestyles.html',
            hasDropdown: true,
            pages: ['lifestyles.html', 'quiz.html', 'program.html', 'catalog.html', 'enroll.html', 'enrolled.html'],
            dropdownItems: [
                { label: 'Lifestyles', link: 'lifestyles.html' },
                { label: 'Skills', link: 'lifestyles.html?view=skillsets' },
                { label: 'Jobs', link: 'lifestyles.html?view=jobs' },
                { label: 'Course Catalog', link: 'catalog.html' }
            ]
        },
        {
            id: 'about',
            label: 'About',
            link: 'about.html',
            pages: ['about.html', 'gallery.html', 'faq.html', 'policies.html']
        },
        {
            id: 'contact',
            label: 'Contact',
            link: 'contact.html',
            pages: ['contact.html']
        }
    ]
};

/**
 * Get current page filename
 */
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop() || 'index.html';
    return page;
}

/**
 * Check if menu item should be active
 */
function isMenuItemActive(menuItem) {
    const currentPage = getCurrentPage();
    return menuItem.pages.includes(currentPage);
}

/**
 * Generate dropdown menu HTML
 */
function generateDropdownMenu(items) {
    const dropdownHTML = items.map(item => 
        `<li><a href="${item.link}">${item.label}</a></li>`
    ).join('');
    
    return `<ul class="dropdown-menu">${dropdownHTML}</ul>`;
}

/**
 * Generate navigation menu HTML
 */
function generateNavigationMenu() {
    const menuHTML = navigationData.menuItems.map(item => {
        const isActive = isMenuItemActive(item);
        const activeClass = isActive ? ' active' : '';
        const dropdownClass = item.hasDropdown ? ' has-dropdown' : '';
        const dropdown = item.hasDropdown ? generateDropdownMenu(item.dropdownItems) : '';
        
        return `
                <li class="nav-item${dropdownClass}${activeClass}">
                    <a href="${item.link}">${item.label}</a>
                    ${dropdown}
                </li>`;
    }).join('');
    
    return menuHTML;
}

/**
 * Academy utility icons (search the catalog + jump to cart).
 * Rendered in a standalone `.nav-actions` cluster (outside the collapsible
 * menu) so they stay visible in the bar on mobile, not buried in the
 * hamburger drawer.
 */
function generateNavIcons() {
    const search = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
    const cart = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`;
    return `
                <a href="catalog.html" class="nav-icon-link" aria-label="Search the course catalog" title="Search the course catalog">${search}</a>
                <a href="enroll.html" class="nav-icon-link nav-cart-link" aria-label="View your cart" title="View your cart">${cart}<span class="nav-cart-badge" data-cart-badge hidden>0</span></a>`;
}

/**
 * Generate complete header HTML
 */
function generateHeader() {
    return `
    <nav class="main-nav">
        <div class="nav-container">
            <div class="nav-brand">
                <a href="${navigationData.logo.link}">
                    <img src="${navigationData.logo.src}" alt="${navigationData.logo.alt}" class="logo">
                </a>
            </div>

            <button class="hamburger" aria-label="Toggle navigation menu" aria-expanded="false">
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
            </button>

            <div class="nav-cluster">
                <ul class="nav-menu">
${generateNavigationMenu()}
                </ul>
                <div class="nav-actions">
${generateNavIcons()}
                </div>
            </div>
        </div>
    </nav>`;
}

/**
 * Keep the cart icon badge in sync with the academy cart (when present).
 */
function updateCartBadge() {
    const badge = document.querySelector('[data-cart-badge]');
    if (!badge) return;
    const cart = window.CK9Cart;
    const count = cart ? (cart.totals().itemCount || 0) : 0;
    if (count > 0) {
        badge.textContent = count > 99 ? '99+' : String(count);
        badge.hidden = false;
    } else {
        badge.hidden = true;
    }
}

/**
 * Load header into container
 */
function loadHeader(containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Header container with ID "${containerId}" not found`);
        return;
    }
    
    container.innerHTML = generateHeader();
}

/**
 * Inject the Academy link into the footer "Quick Links" on every page.
 * The footer markup is hard-coded per page, so we add the link at runtime
 * here (header.js loads site-wide) rather than editing each page's HTML.
 */
function injectFooterLink() {
    const footerLinks = document.querySelector('.footer-links');
    if (!footerLinks) return;

    // Skip if an Academy/lifestyles link is already present.
    const exists = Array.from(footerLinks.querySelectorAll('a')).some(a => {
        const href = (a.getAttribute('href') || '').toLowerCase();
        return href.indexOf('lifestyles.html') !== -1 || a.textContent.trim() === 'Academy';
    });
    if (exists) return;

    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = 'lifestyles.html';
    a.textContent = 'Academy';
    li.appendChild(a);

    // Place it right after the "Services" link when present, else append.
    const links = Array.from(footerLinks.querySelectorAll('li'));
    const servicesLi = links.find(item => {
        const link = item.querySelector('a');
        return link && (link.getAttribute('href') || '').toLowerCase().indexOf('services.html') !== -1;
    });
    if (servicesLi && servicesLi.nextSibling) {
        footerLinks.insertBefore(li, servicesLi.nextSibling);
    } else if (servicesLi) {
        footerLinks.appendChild(li);
    } else {
        footerLinks.appendChild(li);
    }
}

/**
 * Hide the fixed nav while scrolling down, reveal it the moment the user
 * scrolls back up. Site-wide (header.js loads on every page).
 */
function initNavAutoHide() {
    const nav = document.querySelector('.main-nav');
    if (!nav) return;

    let lastY = window.pageYOffset || document.documentElement.scrollTop || 0;
    let ticking = false;
    const REVEAL_AT_TOP = 80; // always show near the very top of the page

    function update() {
        ticking = false;
        const y = window.pageYOffset || document.documentElement.scrollTop || 0;
        const delta = y - lastY;

        // Never hide while the mobile menu is open.
        const menu = nav.querySelector('.nav-menu');
        const menuOpen = menu && menu.classList.contains('active');

        if (y <= REVEAL_AT_TOP || menuOpen) {
            nav.classList.remove('nav-hidden');
        } else if (delta > 6) {
            nav.classList.add('nav-hidden');      // scrolling down
        } else if (delta < -6) {
            nav.classList.remove('nav-hidden');    // scrolling up
        }
        lastY = y;
    }

    window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
    }, { passive: true });
}

/**
 * Initialize header on page load
 */
document.addEventListener('DOMContentLoaded', function() {
    // Auto-load header if container exists
    const container = document.querySelector('[data-header]');
    if (container) {
        container.innerHTML = generateHeader();
    }
    injectFooterLink();
    updateCartBadge();
    document.addEventListener('ck9-cart-change', updateCartBadge);
    initNavAutoHide();
});

// Export for use in other scripts if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { navigationData, generateHeader, loadHeader };
}
