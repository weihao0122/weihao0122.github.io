/**
 * Animation Manager
 * Handles animations and transitions
 */

class AnimationManager {
  constructor() {
    this.animations = new Map();
    this.observers = new Map();
  }

  /**
   * Initialize animation manager
   */
  async init() {
    this.setupIntersectionObserver();
    this.setupTypewriterEffect();
    this.setupPageLoadAnimation();
    this.setupScrollAnimations();
  }

  /**
   * Setup intersection observer for scroll animations
   */
  setupIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
        }
      });
    }, observerOptions);

    this.observers.set('scroll', observer);
  }

  /**
   * Setup typewriter effect for name
   */
  setupTypewriterEffect() {
    const nameElement = document.querySelector('.name-highlight');
    if (!nameElement) return;

    const name = nameElement.getAttribute('data-name') || nameElement.textContent;
    nameElement.textContent = '';

    const typewriter = new TypewriterAnimation(nameElement, name, {
      speed: 100,
      delay: 1000
    });

    this.animations.set('typewriter', typewriter);
    typewriter.start();
  }

  /**
   * Setup page load animation
   */
  setupPageLoadAnimation() {
    // Only apply animation if page hasn't loaded yet
    if (document.readyState === 'loading') {
      document.body.style.opacity = '0';
      document.body.style.transition = 'opacity 0.6s ease-in-out';

      window.addEventListener('load', () => {
        setTimeout(() => {
          document.body.style.opacity = '1';
        }, 100);
      });
    } else {
      // Page is already loaded, ensure it's visible
      document.body.style.opacity = '1';
    }
  }

  /**
   * Setup scroll animations
   */
  setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.timeline-item, .skill-item, .certificate-item, .language-item');
    
    animatedElements.forEach((element, index) => {
      element.style.opacity = '0';
      element.style.transform = 'translateY(30px)';
      element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      
      // Stagger animation delay
      element.style.transitionDelay = `${index * 0.1}s`;
      
      this.observers.get('scroll')?.observe(element);
    });
  }

  /**
   * Animate element when it comes into view
   */
  animateElement(element) {
    element.style.opacity = '1';
    element.style.transform = 'translateY(0)';
    element.classList.add('animate-in');
  }

  /**
   * Create fade in animation
   */
  fadeIn(element, duration = 600) {
    element.style.opacity = '0';
    element.style.transition = `opacity ${duration}ms ease-in-out`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
    });
  }

  /**
   * Create fade out animation
   */
  fadeOut(element, duration = 600) {
    element.style.transition = `opacity ${duration}ms ease-in-out`;
    element.style.opacity = '0';
    
    setTimeout(() => {
      element.style.display = 'none';
    }, duration);
  }

  /**
   * Create slide in animation
   */
  slideIn(element, direction = 'up', duration = 600) {
    const transforms = {
      up: 'translateY(30px)',
      down: 'translateY(-30px)',
      left: 'translateX(30px)',
      right: 'translateX(-30px)'
    };

    element.style.opacity = '0';
    element.style.transform = transforms[direction];
    element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
      element.style.transform = 'translate(0, 0)';
    });
  }

  /**
   * Create scale animation
   */
  scaleIn(element, duration = 400) {
    element.style.opacity = '0';
    element.style.transform = 'scale(0.8)';
    element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
      element.style.transform = 'scale(1)';
    });
  }

  /**
   * Create bounce animation
   */
  bounceIn(element, duration = 800) {
    element.style.opacity = '0';
    element.style.transform = 'scale(0.3)';
    element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms cubic-bezier(0.68, -0.55, 0.265, 1.55)`;
    
    requestAnimationFrame(() => {
      element.style.opacity = '1';
      element.style.transform = 'scale(1)';
    });
  }

  /**
   * Create pulse animation
   */
  pulse(element, duration = 1000) {
    element.style.animation = `pulse ${duration}ms ease-in-out`;
    
    setTimeout(() => {
      element.style.animation = '';
    }, duration);
  }

  /**
   * Create shake animation
   */
  shake(element, duration = 500) {
    element.style.animation = `shake ${duration}ms ease-in-out`;
    
    setTimeout(() => {
      element.style.animation = '';
    }, duration);
  }

  /**
   * Create loading spinner animation
   */
  createLoadingSpinner(container) {
    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner';
    spinner.innerHTML = `
      <div class="spinner-ring"></div>
      <div class="spinner-ring"></div>
      <div class="spinner-ring"></div>
    `;
    
    container.appendChild(spinner);
    return spinner;
  }

  /**
   * Remove loading spinner
   */
  removeLoadingSpinner(spinner) {
    if (spinner && spinner.parentNode) {
      spinner.remove();
    }
  }

  /**
   * Animate counter
   */
  animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current);
    }, 16);
  }

  /**
   * Create progress bar animation
   */
  animateProgressBar(bar, percentage, duration = 1000) {
    bar.style.width = '0%';
    bar.style.transition = `width ${duration}ms ease-in-out`;
    
    setTimeout(() => {
      bar.style.width = `${percentage}%`;
    }, 100);
  }

  /**
   * Create typing effect
   */
  createTypingEffect(element, text, speed = 50) {
    element.textContent = '';
    let i = 0;
    
    const timer = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
  }

  /**
   * Create morphing animation between elements
   */
  morphElement(fromElement, toElement, duration = 600) {
    const fromRect = fromElement.getBoundingClientRect();
    const toRect = toElement.getBoundingClientRect();
    
    const deltaX = fromRect.left - toRect.left;
    const deltaY = fromRect.top - toRect.top;
    const deltaW = fromRect.width / toRect.width;
    const deltaH = fromRect.height / toRect.height;
    
    toElement.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(${deltaW}, ${deltaH})`;
    toElement.style.transition = `transform ${duration}ms ease-in-out`;
    
    requestAnimationFrame(() => {
      toElement.style.transform = 'translate(0, 0) scale(1, 1)';
    });
  }

  /**
   * Create stagger animation for multiple elements
   */
  staggerAnimation(elements, animationType = 'fadeIn', staggerDelay = 100) {
    elements.forEach((element, index) => {
      setTimeout(() => {
        switch (animationType) {
          case 'fadeIn':
            this.fadeIn(element);
            break;
          case 'slideIn':
            this.slideIn(element);
            break;
          case 'scaleIn':
            this.scaleIn(element);
            break;
          case 'bounceIn':
            this.bounceIn(element);
            break;
        }
      }, index * staggerDelay);
    });
  }

  /**
   * Cleanup animations
   */
  cleanup() {
    this.animations.forEach(animation => {
      if (animation.cleanup) {
        animation.cleanup();
      }
    });
    
    this.observers.forEach(observer => {
      observer.disconnect();
    });
    
    this.animations.clear();
    this.observers.clear();
  }
}

/**
 * Typewriter Animation Class
 */
class TypewriterAnimation {
  constructor(element, text, options = {}) {
    this.element = element;
    this.text = text;
    this.options = {
      speed: 50,
      delay: 0,
      ...options
    };
    this.isRunning = false;
  }

  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    this.element.textContent = '';
    
    setTimeout(() => {
      this.type();
    }, this.options.delay);
  }

  type() {
    let i = 0;
    const timer = setInterval(() => {
      if (i < this.text.length) {
        this.element.textContent += this.text.charAt(i);
        i++;
      } else {
        clearInterval(timer);
        this.isRunning = false;
        this.onComplete();
      }
    }, this.options.speed);
  }

  onComplete() {
    // Add cursor blink effect
    this.element.classList.add('typewriter-complete');
  }

  cleanup() {
    this.isRunning = false;
  }
}

// Export to global scope
window.AnimationManager = AnimationManager;
