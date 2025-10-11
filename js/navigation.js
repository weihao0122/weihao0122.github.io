/**
 * Navigation Manager
 * Handles navigation and routing
 */

class NavigationManager {
  constructor() {
    this.currentSection = null;
    this.sections = [];
    this.navItems = [];
  }

  /**
   * Initialize navigation manager
   */
  async init() {
    this.setupSections();
    this.setupNavigation();
    this.setupScrollSpy();
    this.setupKeyboardNavigation();
  }

  /**
   * Setup sections
   */
  setupSections() {
    this.sections = Array.from(document.querySelectorAll('section')).map(section => ({
      element: section,
      id: section.id || section.className.split(' ')[0],
      name: this.getSectionName(section),
      offset: section.offsetTop
    }));
  }

  /**
   * Get section name from element
   */
  getSectionName(section) {
    const title = section.querySelector('.section-title');
    return title ? title.textContent : section.className.split(' ')[0];
  }

  /**
   * Setup navigation
   */
  setupNavigation() {
    this.navItems = document.querySelectorAll('.nav-link');
    
    this.navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = item.getAttribute('href').substring(1);
        this.navigateToSection(targetId);
      });
    });
  }

  /**
   * Setup scroll spy
   */
  setupScrollSpy() {
    let ticking = false;

    const updateActiveSection = () => {
      const scrollPosition = window.pageYOffset + 100;
      
      for (let i = this.sections.length - 1; i >= 0; i--) {
        const section = this.sections[i];
        if (scrollPosition >= section.offset) {
          this.setActiveSection(section.id);
          break;
        }
      }
      
      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateActiveSection);
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestTick);
  }

  /**
   * Setup keyboard navigation
   */
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // Only handle navigation when no input is focused
      if (document.activeElement.tagName === 'INPUT' || 
          document.activeElement.tagName === 'TEXTAREA') {
        return;
      }

      switch (e.key) {
        case 'ArrowUp':
          if (e.ctrlKey) {
            e.preventDefault();
            this.navigateToPreviousSection();
          }
          break;
        case 'ArrowDown':
          if (e.ctrlKey) {
            e.preventDefault();
            this.navigateToNextSection();
          }
          break;
        case 'Home':
          if (e.ctrlKey) {
            e.preventDefault();
            this.navigateToSection('hero');
          }
          break;
        case 'End':
          if (e.ctrlKey) {
            e.preventDefault();
            this.navigateToSection('contact');
          }
          break;
      }
    });
  }

  /**
   * Navigate to specific section
   */
  navigateToSection(sectionId) {
    const section = this.sections.find(s => s.id === sectionId);
    if (section) {
      this.scrollToSection(section.element);
      this.setActiveSection(sectionId);
      this.updateURL(sectionId);
    }
  }

  /**
   * Navigate to previous section
   */
  navigateToPreviousSection() {
    const currentIndex = this.sections.findIndex(s => s.id === this.currentSection);
    if (currentIndex > 0) {
      const previousSection = this.sections[currentIndex - 1];
      this.navigateToSection(previousSection.id);
    }
  }

  /**
   * Navigate to next section
   */
  navigateToNextSection() {
    const currentIndex = this.sections.findIndex(s => s.id === this.currentSection);
    if (currentIndex < this.sections.length - 1) {
      const nextSection = this.sections[currentIndex + 1];
      this.navigateToSection(nextSection.id);
    }
  }

  /**
   * Scroll to section
   */
  scrollToSection(sectionElement) {
    const offset = 80; // Account for fixed header
    const targetPosition = sectionElement.offsetTop - offset;
    
    window.scrollTo({
      top: targetPosition,
      behavior: 'smooth'
    });
  }

  /**
   * Set active section
   */
  setActiveSection(sectionId) {
    if (this.currentSection === sectionId) return;
    
    // Remove active class from all nav items
    this.navItems.forEach(item => {
      item.classList.remove('active');
    });
    
    // Add active class to current nav item
    const activeNavItem = document.querySelector(`.nav-link[href="#${sectionId}"]`);
    if (activeNavItem) {
      activeNavItem.classList.add('active');
    }
    
    this.currentSection = sectionId;
    
    // Update page title
    this.updatePageTitle(sectionId);
  }

  /**
   * Update page title
   */
  updatePageTitle(sectionId) {
    const section = this.sections.find(s => s.id === sectionId);
    if (section) {
      const baseTitle = 'Ken - Graduate Student | Full-Stack Developer';
      document.title = `${section.name} | ${baseTitle}`;
    }
  }

  /**
   * Update URL hash
   */
  updateURL(sectionId) {
    if (history.pushState) {
      history.pushState(null, null, `#${sectionId}`);
    } else {
      window.location.hash = sectionId;
    }
  }

  /**
   * Handle browser back/forward buttons
   */
  setupBrowserNavigation() {
    window.addEventListener('popstate', (e) => {
      const hash = window.location.hash.substring(1);
      if (hash) {
        this.navigateToSection(hash);
      }
    });
  }

  /**
   * Create breadcrumb navigation
   */
  createBreadcrumb() {
    const breadcrumb = document.createElement('nav');
    breadcrumb.className = 'breadcrumb';
    breadcrumb.setAttribute('aria-label', 'Breadcrumb');
    
    const breadcrumbList = document.createElement('ol');
    breadcrumbList.className = 'breadcrumb-list';
    
    this.sections.forEach((section, index) => {
      const breadcrumbItem = document.createElement('li');
      breadcrumbItem.className = 'breadcrumb-item';
      
      if (index === this.sections.length - 1) {
        breadcrumbItem.classList.add('active');
        breadcrumbItem.textContent = section.name;
      } else {
        const link = document.createElement('a');
        link.href = `#${section.id}`;
        link.textContent = section.name;
        link.addEventListener('click', (e) => {
          e.preventDefault();
          this.navigateToSection(section.id);
        });
        breadcrumbItem.appendChild(link);
      }
      
      breadcrumbList.appendChild(breadcrumbItem);
    });
    
    breadcrumb.appendChild(breadcrumbList);
    return breadcrumb;
  }

  /**
   * Create section navigation menu
   */
  createSectionMenu() {
    const menu = document.createElement('nav');
    menu.className = 'section-menu';
    menu.setAttribute('aria-label', 'Section navigation');
    
    const menuList = document.createElement('ul');
    menuList.className = 'section-menu-list';
    
    this.sections.forEach(section => {
      const menuItem = document.createElement('li');
      menuItem.className = 'section-menu-item';
      
      const link = document.createElement('a');
      link.href = `#${section.id}`;
      link.textContent = section.name;
      link.className = 'section-menu-link';
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.navigateToSection(section.id);
      });
      
      menuItem.appendChild(link);
      menuList.appendChild(menuItem);
    });
    
    menu.appendChild(menuList);
    return menu;
  }

  /**
   * Get current section
   */
  getCurrentSection() {
    return this.currentSection;
  }

  /**
   * Get all sections
   */
  getAllSections() {
    return this.sections;
  }

  /**
   * Check if section exists
   */
  hasSection(sectionId) {
    return this.sections.some(section => section.id === sectionId);
  }

  /**
   * Get section by ID
   */
  getSection(sectionId) {
    return this.sections.find(section => section.id === sectionId);
  }

  /**
   * Update section offsets (useful after dynamic content changes)
   */
  updateSectionOffsets() {
    this.sections.forEach(section => {
      section.offset = section.element.offsetTop;
    });
  }

  /**
   * Cleanup navigation
   */
  cleanup() {
    this.navItems.forEach(item => {
      item.removeEventListener('click', this.handleNavClick);
    });
    
    window.removeEventListener('scroll', this.handleScroll);
    window.removeEventListener('keydown', this.handleKeydown);
    window.removeEventListener('popstate', this.handlePopState);
  }
}

// Export to global scope
window.NavigationManager = NavigationManager;
