/**
 * Service Cards Template Manager
 * Centralizes service card HTML generation across all pages
 */

// Resolve asset base path relative to this script's location
const ASSET_BASE = (function() {
  const scripts = document.querySelectorAll('script[src]');
  for (const s of scripts) {
    if (s.src && s.src.includes('service-cards')) {
      // script is at js/service-cards.js, so assets are one level up
      return s.src.replace(/js\/service-cards.*$/, '');
    }
  }
  return '';
})();

const serviceCardsData = [
    {
        id: 'consultation',
        title: 'Pre-Adoption Consultation',
        description: 'A consultation offering expert, tailored guidance to help you choose the right dog and prepare for a successful match.',
        link: 'consultation.html',
        iconSrc: 'assets/icons/adoption_consultation.png',
        iconAlt: 'Consultation icon'
    },
    {
        id: 'virtual-lessons',
        title: 'Virtual Lessons',
        description: 'Professional training from the comfort of your home with live video sessions.',
        link: 'virtual-lessons.html',
        iconSrc: 'assets/icons/virtual_lessons.png',
        iconAlt: 'Virtual Lessons icon'
    },
    {
        id: 'private-lessons',
        title: 'Private Lessons',
        description: 'One-on-one personalized training sessions tailored to your dog\'s unique needs.',
        link: 'private-lessons.html',
        iconSrc: 'assets/icons/private_lessons.png',
        iconAlt: 'Private Lessons icon'
    },
    {
        id: 'day-training',
        title: 'Day Training',
        description: 'Intensive training sessions where your dog learns in the environments that matter most.',
        link: 'day-training.html',
        iconSrc: 'assets/icons/day_training.png',
        iconAlt: 'Day Training icon'
    }
];

/**
 * Generate HTML for a single service card
 */
function generateServiceCard(service) {
    const iconSrc = ASSET_BASE ? ASSET_BASE + service.iconSrc : service.iconSrc;
    return `
        <a href="${service.link}" class="service-card">
            <div class="service-icon-wrapper">
                <div class="service-icon">
                    <img
                      src="${iconSrc}"
                      alt="${service.iconAlt}"
                      class="service-icon-img"
                      loading="eager"
                      onerror="this.onerror=null;this.style.display='none';this.parentElement.innerHTML+='<span class=\\'icon-fallback\\' aria-hidden=\\'true\\'>🐾</span>';"
                    >
                </div>
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        </a>
    `;
}

/**
 * Load service cards into a container
 * @param {string} containerId - The ID of the container element
 */
function loadServiceCards(containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.error(`Service cards container with ID "${containerId}" not found`);
        return;
    }

    const cardsHTML = serviceCardsData.map(service => generateServiceCard(service)).join('');
    container.innerHTML = cardsHTML;
}

/**
 * Initialize service cards on page load
 */
document.addEventListener('DOMContentLoaded', function() {
    // Auto-load service cards if container exists
    const container = document.querySelector('[data-service-cards]');
    if (container) {
        const cardsHTML = serviceCardsData.map(service => generateServiceCard(service)).join('');
        container.innerHTML = cardsHTML;
    }
});

// Export for use in other scripts if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { serviceCardsData, generateServiceCard, loadServiceCards };
}
