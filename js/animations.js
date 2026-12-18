/**
 * Modern Animations & Interactive Effects
 * Choice K9 Academy - Boho Theme
 */

(function() {
  'use strict';

  // ===================================
  // Utility Functions
  // ===================================

  const debounce = (func, wait = 10) => {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };

  const throttle = (func, limit = 100) => {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  };

  const isInViewport = (element, offset = 200) => {
    const rect = element.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) - offset &&
      rect.bottom >= offset
    );
  };

  // ===================================
  // Scroll Progress Indicator
  // ===================================

  function initScrollProgress() {
    /* TEMPORARILY DISABLED */
    /*
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    const updateProgress = () => {
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (window.scrollY / windowHeight) * 100;
      progressBar.style.width = scrolled + '%';
    };

    window.addEventListener('scroll', throttle(updateProgress, 50));
    updateProgress();
    */
  }

  // ===================================
  // Scroll-Triggered Animations
  // ===================================

  // True if the page loaded at the very top (scroll position ~0)
  const PAGE_LOADED_AT_TOP = window.scrollY <= 50;

  function initScrollAnimations() {
    /* TEMPORARILY DISABLED - All elements now visible immediately */
    /*
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    // If not at top on load, reveal everything immediately
    if (!PAGE_LOADED_AT_TOP) {
      animatedElements.forEach(el => el.classList.add('animated'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
          entry.target.classList.add('animated');
        }
      });
    }, { 
      threshold: 0.05,
      rootMargin: '0px 0px 0px 0px'
    });

    animatedElements.forEach(el => observer.observe(el));
    */
  }

  // ===================================
  // Parallax Effects
  // ===================================

  function initParallax() {
    /* TEMPORARILY DISABLED */
    /*
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    const updateParallax = () => {
      const scrolled = window.pageYOffset;
      
      parallaxElements.forEach(element => {
        const speed = element.dataset.parallax || 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
      });
    };

    if (parallaxElements.length > 0) {
      window.addEventListener('scroll', throttle(updateParallax, 10));
      updateParallax();
    }
    */
  }

  // ===================================
  // Sticky Navigation with Scroll Effect
  // ===================================

  function initStickyNav() {
    const nav = document.querySelector('.main-nav');
    if (!nav) return;

    // Set CSS variable for nav height so main content is offset correctly
    const updateNavHeight = () => {
      document.documentElement.style.setProperty('--nav-height', nav.offsetHeight + 'px');
    };
    updateNavHeight();
    window.addEventListener('resize', throttle(updateNavHeight, 200));

    let lastScroll = window.pageYOffset;
    let ticking = false;
    const navHeight = nav.offsetHeight;
    const SCROLL_THRESHOLD = 5; // minimum px change to trigger hide/show

    const handleScroll = () => {
      const currentScroll = window.pageYOffset;

      if (currentScroll > 100) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }

      // TEMPORARILY DISABLED: nav hide/show on scroll
      // Always keep nav visible
      nav.style.transform = 'translateY(0)';

      lastScroll = currentScroll;
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(handleScroll);
        ticking = true;
      }
    });
  }

  // ===================================
  // Animated Counters
  // ===================================

  function initCounters() {
    /* TEMPORARILY DISABLED */
    /*
    const counters = document.querySelectorAll('.experience-card h3');
    
    const animateCounter = (element) => {
      const originalText = element.textContent.trim();
      const hasPlus = originalText.includes('+');
      const hasPercent = originalText.includes('%');
      const target = parseInt(originalText.replace(/[^0-9]/g, ''));
      
      if (isNaN(target)) return;
      
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;
      
      // Determine suffix
      let suffix = '';
      if (hasPercent) {
        suffix = '%';
      } else if (hasPlus) {
        suffix = '+';
      }

      const updateCounter = () => {
        current += increment;
        if (current < target) {
          element.textContent = Math.floor(current) + suffix;
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = target + suffix;
        }
      };

      updateCounter();
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
          entry.target.dataset.animated = 'true';
          animateCounter(entry.target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
    */
  }

  // ===================================
  // Ripple Effect on Buttons
  // ===================================

  function initRippleEffect() {
    /* TEMPORARILY DISABLED */
    /*
    const buttons = document.querySelectorAll('.btn, .ripple-effect');

    buttons.forEach(button => {
      button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
      });
    });
    */
  }

  // ===================================
  // Hover Tilt Effect
  // ===================================

  function initTiltEffect() {
    /* TEMPORARILY DISABLED */
    /*
    const tiltElements = document.querySelectorAll('.hover-tilt, .service-card');

    tiltElements.forEach(element => {
      element.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;

        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      });

      element.addEventListener('mouseleave', function() {
        this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
      });
    });
    */
  }

  // ===================================
  // Stagger Animation for Cards
  // ===================================

  function initStaggerAnimation() {
    /* TEMPORARILY DISABLED */
    /*
    const cardContainers = document.querySelectorAll('.service-cards, .testimonial-grid, .resource-grid, .experience-grid');

    cardContainers.forEach(container => {
      const animateCards = () => {
        const cards = container.children;
        if (cards.length === 0) return;
        Array.from(cards).forEach((card, index) => {
          setTimeout(() => {
            card.classList.add('fade-in-up', 'animated');
          }, index * 50);
        });
      };

      // If not at top on load, reveal all cards immediately
      if (!PAGE_LOADED_AT_TOP) {
        setTimeout(() => {
          Array.from(container.children).forEach(card => {
            card.classList.add('fade-in-up', 'animated');
          });
        }, 0);
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => animateCards(), 50);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05 });

      observer.observe(container);
    });
    */
  }

  // ===================================
  // Smooth Scroll for Anchor Links
  // ===================================

  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const navHeight = document.querySelector('.main-nav')?.offsetHeight || 0;
          const targetPosition = target.offsetTop - navHeight - 20;

          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  // ===================================
  // Image Lazy Loading with Fade In
  // ===================================

  function initLazyLoading() {
    /* TEMPORARILY DISABLED - Images now load normally without fade animation */
    /*
    const images = document.querySelectorAll('img[loading="lazy"]');

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          
          // Skip icons - they should always be visible
          if (img.classList.contains('service-icon-img') || 
              img.classList.contains('logo') ||
              img.closest('.social-links') ||
              img.closest('.service-icon')) {
            imageObserver.unobserve(img);
            return;
          }
          
          img.addEventListener('load', () => {
            img.style.opacity = '1';
          });
          
          img.addEventListener('error', () => {
            // Still show on error
            img.style.opacity = '1';
          });

          imageObserver.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
    */
  }

  // ===================================
  // Animated Section Titles
  // ===================================

  function initSectionTitles() {
    /* TEMPORARILY DISABLED */
    /*
    const titles = document.querySelectorAll('section h2');

    if (!PAGE_LOADED_AT_TOP) {
      titles.forEach(title => title.classList.add('animated'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
          entry.target.classList.add('animated');
        }
      });
    }, { threshold: 0.2 });

    titles.forEach(title => observer.observe(title));
    */
  }

  // ===================================
  // Form Input Animations
  // ===================================

  function initFormAnimations() {
    /* TEMPORARILY DISABLED */
    /*
    const formInputs = document.querySelectorAll('.form-input, .form-textarea');

    formInputs.forEach(input => {
      // Add floating label effect
      input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
      });

      input.addEventListener('blur', function() {
        if (!this.value) {
          this.parentElement.classList.remove('focused');
        }
      });

      // Add ripple effect on focus
      input.addEventListener('focus', function() {
        const ripple = document.createElement('span');
        ripple.className = 'input-ripple';
        this.parentElement.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
      });
    });
    */
  }

  // ===================================
  // Mouse Follow Effect (Subtle)
  // ===================================

  function initMouseFollow() {
    // Disabled to prevent hover effect on hero-content
    return;
  }

  // ===================================
  // Card Hover Glow Effect
  // ===================================

  function initCardGlow() {
    const cards = document.querySelectorAll('.service-card, .testimonial-card, .resource-card');

    cards.forEach(card => {
      card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        this.style.setProperty('--mouse-x', x + 'px');
        this.style.setProperty('--mouse-y', y + 'px');
      });
    });
  }

  // ===================================
  // Text Reveal Animation
  // ===================================

  function initTextReveal() {
    const textElements = document.querySelectorAll('.text-reveal');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    textElements.forEach(element => observer.observe(element));
  }

  // ===================================
  // Navbar Dropdown Enhancement
  // ===================================

  function initDropdownEnhancement() {
    // Dropdown now handled purely by CSS for reliability
    // No JavaScript manipulation needed
    return;
  }

  // ===================================
  // Quick Link Cards Animation
  // ===================================

  function initQuickLinks() {
    const quickLinks = document.querySelectorAll('.quick-link-card');

    quickLinks.forEach((link, index) => {
      // If not at top on load, show immediately
      if (!PAGE_LOADED_AT_TOP) {
        link.style.opacity = '1';
        link.style.transform = 'translateY(0)';
        return;
      }

      link.style.opacity = '0';
      link.style.transform = 'translateY(30px)';

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              link.style.transition = 'all 0.6s ease';
              link.style.opacity = '1';
              link.style.transform = 'translateY(0)';
            }, index * 150);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });

      observer.observe(link);
    });
  }

  // ===================================
  // Gallery Item Animations
  // ===================================

  function initGalleryAnimations() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach((item, index) => {
      // If not at top on load, show immediately
      if (!PAGE_LOADED_AT_TOP) {
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
        return;
      }

      item.style.opacity = '0';
      item.style.transform = 'scale(0.8)';

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              item.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, index * 50);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1 });

      observer.observe(item);
    });
  }

  // ===================================
  // Footer Animation
  // ===================================

  function initFooterAnimation() {
    // Footer is always visible
    const footer = document.querySelector('.main-footer');
    if (!footer) return;
    footer.querySelectorAll('.footer-section').forEach(section => {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    });
  }




  // ===================================
  // Scroll to Top Button
  // ===================================

  function initScrollToTop() {
    const button = document.createElement('button');
    button.className = 'scroll-to-top';
    button.setAttribute('aria-label', 'Scroll to top');
    button.innerHTML = '↑';
    document.body.appendChild(button);

    const toggleButton = () => {
      if (window.pageYOffset > 300) {
        button.classList.add('visible');
      } else {
        button.classList.remove('visible');
      }
    };

    button.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

    window.addEventListener('scroll', throttle(toggleButton, 100));
    toggleButton();
  }

  // ===================================
  // Animated Number Counters (Enhanced)
  // ===================================

  function initEnhancedCounters() {
    const counters = document.querySelectorAll('.experience-card h3');
    
    const animateValue = (element, start, end, duration, suffix = '') => {
      // Fallback: if animation fails, just show the end value with suffix
      if (!end || isNaN(end) || end === 0) {
        element.textContent = end + suffix;
        return;
      }
      
      const range = end - start;
      const increment = range / (duration / 16);
      let current = start;

      const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
          element.textContent = end + suffix;
          clearInterval(timer);
        } else {
          element.textContent = Math.floor(current) + suffix;
        }
      }, 16);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = 'true';
          const text = entry.target.textContent.trim();
          const hasPlus = text.includes('+');
          const hasPercent = text.includes('%');
          const number = parseInt(text.replace(/[^0-9]/g, ''), 10);
          
          // Fallback: if no valid number found, keep original text
          if (isNaN(number) || number === 0) {
            return;
          }
          
          // Determine the correct suffix
          let suffix = '';
          if (hasPercent) {
            suffix = '%';
          } else if (hasPlus) {
            suffix = '+';
          }
          
          animateValue(entry.target, 0, number, 2000, suffix);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
  }

  // ===================================
  // Magnetic Button Effect
  // ===================================

  function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');

    buttons.forEach(button => {
      button.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const moveX = x * 0.15;
        const moveY = y * 0.15;

        this.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });

      button.addEventListener('mouseleave', function() {
        this.style.transform = 'translate(0, 0)';
      });
    });
  }

  // ===================================
  // Parallax Images
  // ===================================

  function initParallaxImages() {
    const images = document.querySelectorAll('.trainer-photo, .service-card img:not(.service-icon-img), .resource-card img');

    const handleScroll = () => {
      images.forEach(img => {
        if (isInViewport(img, 200)) {
          const rect = img.getBoundingClientRect();
          const scrolled = window.pageYOffset;
          const rate = scrolled * -0.05;
          
          img.style.transform = `translateY(${rate}px)`;
        }
      });
    };

    window.addEventListener('scroll', throttle(handleScroll, 10));
  }

  // ===================================
  // Text Typing Effect
  // ===================================

  function initTypingEffect() {
    const elements = document.querySelectorAll('[data-typing]');

    elements.forEach(element => {
      const text = element.textContent;
      const speed = parseInt(element.dataset.typingSpeed) || 50;
      element.textContent = '';
      element.style.opacity = '1';

      let index = 0;
      const type = () => {
        if (index < text.length) {
          element.textContent += text.charAt(index);
          index++;
          setTimeout(type, speed);
        }
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && index === 0) {
            type();
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });

      observer.observe(element);
    });
  }

  // ===================================
  // Card Flip Effect (for special cards)
  // ===================================

  function initCardFlip() {
    const flipCards = document.querySelectorAll('[data-flip]');

    flipCards.forEach(card => {
      card.addEventListener('click', function() {
        this.classList.toggle('flipped');
      });
    });
  }

  // ===================================
  // Cursor Trail Effect (Subtle)
  // ===================================

  function initCursorTrail() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const trail = [];
    const trailLength = 5;

    hero.addEventListener('mousemove', function(e) {
      const dot = document.createElement('div');
      dot.className = 'cursor-trail';
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
      
      this.appendChild(dot);
      trail.push(dot);

      if (trail.length > trailLength) {
        const oldDot = trail.shift();
        oldDot.remove();
      }

      setTimeout(() => {
        dot.style.opacity = '0';
        dot.style.transform = 'scale(0)';
      }, 10);

      setTimeout(() => dot.remove(), 500);
    });
  }

  // ===================================
  // Form Validation Animation
  // ===================================

  function initFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
      const inputs = form.querySelectorAll('input, textarea');

      inputs.forEach(input => {
        input.addEventListener('blur', function() {
          const parent = this.closest('.form-group');
          
          if (this.value.trim() !== '') {
            parent.classList.remove('error');
            parent.classList.add('success');
          } else if (this.hasAttribute('required')) {
            parent.classList.remove('success');
            parent.classList.add('error');
          }
        });

        input.addEventListener('input', function() {
          const parent = this.closest('.form-group');
          parent.classList.remove('error', 'success');
        });
      });
    });
  }

  // ===================================
  // Image Reveal on Scroll
  // ===================================

  function initImageReveal() {
    // Disabled to prevent images from being hidden
    // Images now load normally without animation
    return;
  }

  // ===================================
  // Section Background Parallax
  // ===================================

  function initSectionParallax() {
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
      sections.forEach(section => {
        if (isInViewport(section, 0)) {
          const rect = section.getBoundingClientRect();
          const scrollPercent = (window.innerHeight - rect.top) / window.innerHeight;
          const opacity = 0.5 + (scrollPercent * 0.5);
          
          section.style.setProperty('--scroll-opacity', opacity);
        }
      });
    };

    window.addEventListener('scroll', throttle(handleScroll, 50));
  }

  // ===================================
  // Navbar Active Link Highlight
  // ===================================

  function initActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-item a');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    navLinks.forEach(link => {
      const linkPage = link.getAttribute('href');
      if (linkPage === currentPage) {
        link.closest('.nav-item').classList.add('active');
      }
    });
  }

  // ===================================
  // Update Init Function
  // ===================================

  function init() {
    /* TEMPORARILY DISABLED - All animations commented out for testing */
    /*
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      console.log('Reduced motion preferred - limiting animations');
      initActiveNavLink();
      return;
    }

    // Initialize all animation modules
    initScrollProgress();
    initScrollAnimations();
    initParallax();
    initStickyNav();
    initCounters();
    initEnhancedCounters();
    initRippleEffect();
    initTiltEffect();
    initStaggerAnimation();
    initSmoothScroll();
    initLazyLoading();
    initSectionTitles();
    initFormAnimations();
    initMouseFollow();
    initCardGlow();
    initTextReveal();
    initDropdownEnhancement();
    initQuickLinks();
    initGalleryAnimations();
    initFooterAnimation();
    initScrollToTop();
    initMagneticButtons();
    initParallaxImages();
    initTypingEffect();
    initCardFlip();
    initFormValidation();
    initImageReveal();
    initSectionParallax();
    initActiveNavLink();

    console.log('✨ All animations initialized successfully');
    */
    
    // Only keep essential non-animation functionality
    initActiveNavLink();
    initStickyNav(); // Keep nav functionality without animations
    initSmoothScroll(); // Keep smooth scrolling
    
    console.log('⚠️ Animations temporarily disabled - only essential functionality active');
  }

  // Re-export init for external use
  window.ChoiceK9Animations = { init };

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-initialize on page show (for back/forward cache)
  window.addEventListener('pageshow', function(event) {
    if (event.persisted) {
      init();
    }
  });

})();
