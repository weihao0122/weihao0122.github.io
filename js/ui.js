/**
 * UI Manager
 * Handles UI rendering and DOM manipulation
 */

class UIManager {
  constructor() {
    this.iconsInitialized = false;
  }

  /**
   * Initialize UI manager
   */
  async init() {
    await this.initializeIcons();
    this.setupResponsiveHandlers();
  }

  /**
   * Initialize Lucide icons
   */
  async initializeIcons() {
    if (typeof lucide !== 'undefined') {
      try {
        lucide.createIcons();
        this.iconsInitialized = true;
        console.log('✅ UIManager: Icons initialized successfully');
      } catch (error) {
        console.error('❌ UIManager: Failed to initialize icons:', error);
      }
    } else {
      console.warn('⚠️ UIManager: Lucide not available');
    }
  }

  /**
   * Setup responsive handlers
   */
  setupResponsiveHandlers() {
    // Handle window resize
    window.addEventListener('resize', this.debounce(() => {
      this.handleResize();
    }, 250));

    // Handle orientation change
    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        this.handleResize();
      }, 100);
    });
  }

  /**
   * Handle window resize
   */
  handleResize() {
    // Recalculate any size-dependent elements
    this.updateViewportHeight();
    this.adjustTimelinePositions();
  }

  /**
   * Update viewport height for mobile browsers
   */
  updateViewportHeight() {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }

  /**
   * Adjust timeline positions for better visual alignment
   */
  adjustTimelinePositions() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
      if (index % 2 === 0) {
        item.classList.add('timeline-item-even');
      } else {
        item.classList.add('timeline-item-odd');
      }
    });
  }

  /**
   * Show loading state
   */
  showLoading() {
    const loader = document.createElement('div');
    loader.className = 'loading-overlay';
    loader.innerHTML = `
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>Loading...</p>
      </div>
    `;
    document.body.appendChild(loader);
  }

  /**
   * Hide loading state
   */
  hideLoading() {
    const loader = document.querySelector('.loading-overlay');
    if (loader) {
      loader.remove();
    }
  }

  /**
   * Show notification
   */
  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-message">${message}</span>
        <button class="notification-close" aria-label="Close notification">
          <i data-lucide="x"></i>
        </button>
      </div>
    `;

    document.body.appendChild(notification);

    // Auto remove after 5 seconds
    setTimeout(() => {
      this.removeNotification(notification);
    }, 5000);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
      this.removeNotification(notification);
    });
  }

  /**
   * Remove notification
   */
  removeNotification(notification) {
    notification.classList.add('notification-removing');
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 300);
  }

  /**
   * Update page title dynamically
   */
  updatePageTitle(section) {
    const baseTitle = 'Ken - Graduate Student | Full-Stack Developer';
    if (section) {
      document.title = `${section} | ${baseTitle}`;
    } else {
      document.title = baseTitle;
    }
  }

  /**
   * Smooth scroll to element
   */
  scrollToElement(element, offset = 0) {
    if (!element) return;

    const elementPosition = element.offsetTop - offset;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }

  /**
   * Get element position relative to viewport
   */
  getElementPosition(element) {
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top + window.pageYOffset,
      left: rect.left + window.pageXOffset,
      bottom: rect.bottom + window.pageYOffset,
      right: rect.right + window.pageXOffset,
      width: rect.width,
      height: rect.height
    };
  }

  /**
   * Check if element is in viewport
   */
  isElementInViewport(element, threshold = 0.1) {
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;

    return (
      rect.top <= windowHeight * (1 - threshold) &&
      rect.bottom >= windowHeight * threshold &&
      rect.left <= windowWidth * (1 - threshold) &&
      rect.right >= windowWidth * threshold
    );
  }

  /**
   * Add CSS class with animation
   */
  addClassWithAnimation(element, className, animationClass = 'fade-in') {
    if (!element) return;

    element.classList.add(animationClass);
    setTimeout(() => {
      element.classList.add(className);
      element.classList.remove(animationClass);
    }, 10);
  }

  /**
   * Remove CSS class with animation
   */
  removeClassWithAnimation(element, className, animationClass = 'fade-out') {
    if (!element) return;

    element.classList.add(animationClass);
    setTimeout(() => {
      element.classList.remove(className);
      element.classList.remove(animationClass);
    }, 300);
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
   * Create tooltip
   */
  createTooltip(element, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    
    document.body.appendChild(tooltip);
    
    const updatePosition = () => {
      const rect = element.getBoundingClientRect();
      tooltip.style.left = `${rect.left + rect.width / 2}px`;
      tooltip.style.top = `${rect.top - tooltip.offsetHeight - 8}px`;
    };

    element.addEventListener('mouseenter', () => {
      tooltip.classList.add('tooltip-visible');
      updatePosition();
    });

    element.addEventListener('mouseleave', () => {
      tooltip.classList.remove('tooltip-visible');
    });

    element.addEventListener('mousemove', updatePosition);
  }

  /**
   * Format date
   */
  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  /**
   * Format number with commas
   */
  formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  /**
   * Copy text to clipboard
   */
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      this.showNotification('Copied to clipboard!', 'success');
    } catch (error) {
      console.error('Failed to copy to clipboard:', error);
      this.showNotification('Failed to copy to clipboard', 'error');
    }
  }
}

// Export to global scope
window.UIManager = UIManager;
