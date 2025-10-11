/**
 * Interaction Manager
 * Handles user interactions and event management
 */

class InteractionManager {
  constructor() {
    this.ui = null;
    this.isScrolling = false;
    this.scrollTimeout = null;
  }

  /**
   * Initialize interaction manager
   */
  async init() {
    // Wait for UI module to be available
    setTimeout(() => {
      this.ui = window.portfolioApp?.modules?.ui;
      this.setupScrollHandlers();
      this.setupClickHandlers();
      this.setupKeyboardHandlers();
      this.setupHoverHandlers();
      this.setupTouchHandlers();
      this.removeExternalLinkIcons();
    }, 100);
  }

  /**
   * Setup scroll handlers
   */
  setupScrollHandlers() {
    // Back to top button
    this.setupBackToTopButton();

    // Scroll-based animations
    this.setupScrollAnimations();

    // Parallax effects (disabled to prevent conflicts)
    // this.setupParallaxEffects();

    // Scroll spy for navigation
    this.setupScrollSpy();
  }

  /**
   * Setup back to top button
   */
  setupBackToTopButton() {
    const backToTopBtn = document.getElementById('backToTop');
    if (!backToTopBtn) return;

    // Show/hide button based on scroll position
    window.addEventListener('scroll', this.throttle(() => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      
      if (scrollTop > 300) {
        backToTopBtn.classList.add('visible');
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.pointerEvents = 'auto';
      } else {
        backToTopBtn.classList.remove('visible');
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.pointerEvents = 'none';
      }
    }, 100));

    // Click handler
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      this.scrollToTop();
    });
  }

  /**
   * Setup scroll animations
   */
  setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.timeline-item, .skill-item, .certificate-item, .language-item');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
      observer.observe(element);
    });
  }

  /**
   * Setup scroll spy
   */
  setupScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', this.throttle(() => {
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
          current = section.getAttribute('id') || section.className.split(' ')[0];
        }
      });

      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
          link.classList.add('active');
        }
      });
    }, 100));
  }

  /**
   * Setup click handlers
   */
  setupClickHandlers() {
    // Smooth scroll for anchor links
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link) {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          this.scrollToElement(targetElement);
        }
      }
    });

    // Project card interactions
    this.setupProjectCardInteractions();

    // External link handling
    this.setupExternalLinkHandling();
  }

  /**
   * Setup project card interactions
   */
  setupProjectCardInteractions() {
    const projectCards = document.querySelectorAll('.project-link');
    
    projectCards.forEach(card => {
      // Hover effects
      card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-4px)';
        card.style.transition = 'transform 0.3s ease';
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
      });

      // Click tracking (for analytics)
      card.addEventListener('click', (e) => {
        const projectTitle = card.querySelector('h3')?.textContent;
        console.log(`Project clicked: ${projectTitle}`);
        
        // Add click animation
        card.style.transform = 'scale(0.98)';
        setTimeout(() => {
          card.style.transform = 'translateY(-4px)';
        }, 150);
      });
    });
  }

  /**
   * Remove external link icons from all links
   */
  removeExternalLinkIcons() {
    // Remove all external link icons from the page
    const externalIcons = document.querySelectorAll('[data-lucide="external-link"], .external-icon');
    externalIcons.forEach(icon => {
      icon.remove();
    });
    console.log('✅ Removed external link icons');
    
    // Also remove any icons that might be added by Lucide
    setTimeout(() => {
      const lucideExternalIcons = document.querySelectorAll('[data-lucide="external-link"]');
      lucideExternalIcons.forEach(icon => {
        icon.remove();
      });
      if (lucideExternalIcons.length > 0) {
        console.log('✅ Removed additional external link icons');
      }
    }, 500);
  }

  /**
   * Setup external link handling
   */
  setupExternalLinkHandling() {
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    
    externalLinks.forEach(link => {
      // Remove any existing external link icons
      const existingIcons = link.querySelectorAll('.external-icon');
      existingIcons.forEach(icon => icon.remove());

      // Open in new tab
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });
  }

  /**
   * Setup keyboard handlers
   */
  setupKeyboardHandlers() {
    document.addEventListener('keydown', (e) => {
      // Home key - scroll to top
      if (e.key === 'Home' && e.ctrlKey) {
        e.preventDefault();
        this.scrollToTop();
      }
      
      // End key - scroll to bottom
      if (e.key === 'End' && e.ctrlKey) {
        e.preventDefault();
        this.scrollToBottom();
      }

      // Escape key - close any open modals/notifications
      if (e.key === 'Escape') {
        this.closeAllModals();
      }

      // Arrow keys for navigation
      if (e.key === 'ArrowUp' && e.ctrlKey) {
        e.preventDefault();
        this.scrollToPreviousSection();
      }
      
      if (e.key === 'ArrowDown' && e.ctrlKey) {
        e.preventDefault();
        this.scrollToNextSection();
      }
    });
  }

  /**
   * Setup hover handlers
   */
  setupHoverHandlers() {
    // Skill items hover effects
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-2px)';
        item.style.transition = 'transform 0.2s ease';
      });

      item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0)';
      });
    });

    // Certificate items hover effects
    const certificateItems = document.querySelectorAll('.certificate-item');
    certificateItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-2px)';
        item.style.transition = 'transform 0.2s ease';
      });

      item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0)';
      });
    });

    // Language items hover effects
    const languageItems = document.querySelectorAll('.language-item');
    languageItems.forEach(item => {
      item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-2px)';
        item.style.transition = 'transform 0.2s ease';
      });

      item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0)';
      });
    });
  }

  /**
   * Setup touch handlers for mobile
   */
  setupTouchHandlers() {
    if ('ontouchstart' in window) {
      document.body.classList.add('touch-device');
      
      // Add touch feedback for interactive elements
      const interactiveElements = document.querySelectorAll('a, button, .skill-item, .certificate-item, .language-item');
      
      interactiveElements.forEach(element => {
        element.addEventListener('touchstart', () => {
          element.classList.add('touch-active');
        });

        element.addEventListener('touchend', () => {
          setTimeout(() => {
            element.classList.remove('touch-active');
          }, 150);
        });
      });
    }
  }

  /**
   * Scroll to top
   */
  scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  /**
   * Scroll to bottom
   */
  scrollToBottom() {
    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: 'smooth'
    });
  }

  /**
   * Scroll to element
   */
  scrollToElement(element, offset = 80) {
    if (!element) return;

    const elementPosition = element.offsetTop - offset;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }

  /**
   * Scroll to previous section
   */
  scrollToPreviousSection() {
    const sections = document.querySelectorAll('section');
    const currentScroll = window.pageYOffset;
    
    for (let i = sections.length - 1; i >= 0; i--) {
      if (sections[i].offsetTop < currentScroll - 100) {
        this.scrollToElement(sections[i]);
        break;
      }
    }
  }

  /**
   * Scroll to next section
   */
  scrollToNextSection() {
    const sections = document.querySelectorAll('section');
    const currentScroll = window.pageYOffset;
    
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop > currentScroll + 100) {
        this.scrollToElement(sections[i]);
        break;
      }
    }
  }

  /**
   * Close all modals
   */
  closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
      modal.classList.remove('active');
    });
  }

  /**
   * Throttle function
   */
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  /**
   * Debounce function
   */
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
}

// Export to global scope
window.InteractionManager = InteractionManager;
