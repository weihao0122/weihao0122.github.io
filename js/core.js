/**
 * Core Portfolio Application
 * Main application controller and initialization
 */

class PortfolioApp {
  constructor() {
    this.config = window.PortfolioData;
    this.configZH = window.PortfolioDataZH;
    this.modules = {};
    this.isInitialized = false;
    this.currentLanguage = 'en'; // 默认英文
  }

  /**
   * Initialize the application
   */
  async init() {
    try {
      // Wait for DOM to be ready
      if (document.readyState === 'loading') {
        await this.waitForDOM();
      }

      // Load language preference
      this.loadLanguagePreference();

      // Initialize modules
      await this.initializeModules();

      // Render the application
      this.render();

      // Initialize icons after rendering
      this.initializeIconsAfterRender();

      // Setup event listeners
      this.setupEventListeners();

      // Update language buttons after everything is set up
      this.updateLanguageButtons();

      this.isInitialized = true;
      console.log('Portfolio application initialized successfully');
    } catch (error) {
      console.error('Failed to initialize portfolio application:', error);
    }
  }

  /**
   * Initialize icons after rendering
   */
  initializeIconsAfterRender() {
    // Wait a bit for DOM to be fully rendered
    setTimeout(() => {
      if (typeof lucide !== 'undefined') {
        lucide.createIcons();
        console.log('✅ Core: Icons initialized after render');
      } else {
        console.error('❌ Core: Lucide not available for icon initialization');
      }
    }, 200);
  }

  /**
   * Wait for DOM to be ready
   */
  waitForDOM() {
    return new Promise(resolve => {
      document.addEventListener('DOMContentLoaded', resolve);
    });
  }

  /**
   * Initialize all modules
   */
  async initializeModules() {
    try {
      // Initialize UI module
      console.log('🔧 Initializing UI module...');
      this.modules.ui = new UIManager();
      await this.modules.ui.init();
      console.log('✅ UI module initialized');

      // Initialize navigation module
      console.log('🔧 Initializing Navigation module...');
      this.modules.navigation = new NavigationManager();
      await this.modules.navigation.init();
      console.log('✅ Navigation module initialized');

      // Initialize animations module
      console.log('🔧 Initializing Animations module...');
      this.modules.animations = new AnimationManager();
      await this.modules.animations.init();
      console.log('✅ Animations module initialized');

      // Initialize interactions module
      console.log('🔧 Initializing Interactions module...');
      this.modules.interactions = new InteractionManager();
      await this.modules.interactions.init();
      console.log('✅ Interactions module initialized');
    } catch (error) {
      console.error('❌ Module initialization failed:', error);
      throw error;
    }
  }

  /**
   * Render the application
   */
  render() {
    console.log('🔧 Rendering application...');
    const appContainer = document.getElementById('app');
    if (!appContainer) {
      throw new Error('App container not found');
    }

    // Render main content
    const html = this.generateHTML();
    console.log('🔧 Generated HTML length:', html.length);
    appContainer.innerHTML = html;
    console.log('✅ Application rendered successfully');
  }

  /**
   * Generate HTML structure
   */
  generateHTML() {
    return `
      <main class="portfolio-main">
        ${this.renderHeroSection()}
        ${this.renderAboutSection()}
        ${this.renderEducationSection()}
        ${this.renderExperienceSection()}
        ${this.renderProjectsSection()}
        ${this.renderSkillsSection()}
        ${this.renderCertificatesSection()}
        ${this.renderLanguagesSection()}
        ${this.renderContactSection()}
      </main>
      ${this.renderNavigation()}
      ${this.renderBackToTop()}
    `;
  }

  /**
   * Render hero section
   */
  renderHeroSection() {
    const { personal } = this.getCurrentConfig();
    return `
      <section class="hero-section">
        <div class="container">
          <h1 class="hero-title">
            Hi, I'm <span class="name-highlight" data-name="${personal.name}">${personal.name}</span>.
          </h1>
          <div class="hero-content">
            <p>${personal.bio}</p>
            <p>${personal.description}</p>
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Render about section
   */
  renderAboutSection() {
    const { about } = this.getCurrentConfig();
    return `
      <section class="about-section">
        <div class="container">
          <h2 class="section-title">${this.getText('about')}</h2>
          <div class="about-content">
            ${about.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Render education section
   */
  renderEducationSection() {
    const { education } = this.getCurrentConfig();
    return `
      <section class="education-section">
        <div class="container">
          <h2 class="section-title">${this.getText('education')}</h2>
          <div class="timeline">
            ${education.map(edu => this.renderEducationItem(edu)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Render education item
   */
  renderEducationItem(edu) {
    return `
      <div class="timeline-item">
        <div class="timeline-icon">
          <i data-lucide="graduation-cap"></i>
        </div>
        <div class="timeline-content">
          <div class="timeline-card">
            <div class="timeline-header">
              <div class="timeline-info">
                <h3>${edu.degree}</h3>
                <p class="institution">${edu.school}</p>
                <p class="location">${edu.location}</p>
              </div>
              <span class="timeline-period">${edu.period}</span>
            </div>
            <p class="timeline-description">${edu.description}</p>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Render experience section
   */
  renderExperienceSection() {
    const { experience } = this.getCurrentConfig();
    return `
      <section class="experience-section">
        <div class="container">
          <h2 class="section-title">${this.getText('experience')}</h2>
          <div class="timeline">
            ${experience.map(exp => this.renderExperienceItem(exp)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Render experience item
   */
  renderExperienceItem(exp) {
    return `
      <div class="timeline-item">
        <div class="timeline-icon experience-icon">
          <i data-lucide="briefcase"></i>
        </div>
        <div class="timeline-content">
          <div class="timeline-card experience-card">
            <div class="timeline-header">
              <div class="timeline-info">
                <h3>${exp.title}</h3>
                <p class="institution">${exp.company}</p>
                <p class="location">${exp.location}</p>
              </div>
              <span class="timeline-period">${exp.period}</span>
            </div>
            <ul class="timeline-description-list">
              ${exp.description.map(desc => `<li>${desc}</li>`).join('')}
            </ul>
            <div class="tech-tags">
              ${exp.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Render projects section
   */
  renderProjectsSection() {
    const { projects } = this.getCurrentConfig();
    return `
      <section class="projects-section">
        <div class="container">
          <h2 class="section-title">${this.getText('projects')}</h2>
          <p class="section-subtitle">${this.getText('projects_subtitle')}</p>
          <div class="timeline">
            ${projects.map((project, index) => this.renderProjectItem(project, index)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Render project item
   */
  renderProjectItem(project, index) {
    const iconClass = index === 0 ? 'project-icon-1' : 'project-icon-2';
    return `
      <div class="timeline-item">
        <div class="timeline-icon ${iconClass}">
          <i data-lucide="${index === 0 ? 'code' : 'bot'}"></i>
        </div>
        <div class="timeline-content">
          <a href="${project.github}" target="_blank" class="project-link">
            <div class="timeline-card project-card">
              <div class="timeline-header">
                <div class="timeline-info">
                  <h3>${project.title}</h3>
                  <p class="institution">${project.role} - ${index === 0 ? this.getText('full_stack_app') : this.getText('ai_tool')}</p>
                </div>
                <div class="project-meta">
                  <span class="timeline-period">${project.period}</span>
                  <i data-lucide="chevron-right" class="project-arrow"></i>
                </div>
              </div>
              <p class="timeline-description">${project.description}</p>
              <div class="tech-tags">
                ${project.technologies.map(tech => `<span class="tech-tag project-tech-tag">${tech}</span>`).join('')}
              </div>
            </div>
          </a>
        </div>
      </div>
    `;
  }

  /**
   * Render skills section
   */
  renderSkillsSection() {
    const { skills } = this.getCurrentConfig();
    return `
      <section class="skills-section">
        <div class="container">
          <h2 class="section-title">${this.getText('tech_stack')}</h2>
          <p class="section-subtitle">${this.getText('tech_stack_subtitle')}</p>
          <div class="skills-grid">
            ${Object.entries(skills).map(([category, skillList]) => this.renderSkillCategory(category, skillList)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Render skill category
   */
  renderSkillCategory(category, skillList) {
    return `
      <div class="skill-category">
        <h3 class="skill-category-title">${category}</h3>
        <div class="skill-grid">
          ${skillList.map(skill => this.renderSkillItem(skill)).join('')}
        </div>
      </div>
    `;
  }

  /**
   * Render skill item
   */
  renderSkillItem(skill) {
    return `
      <div class="skill-item">
        <div class="skill-icon">
          <i data-lucide="${skill.icon}"></i>
        </div>
        <h4 class="skill-name">${skill.name}</h4>
      </div>
    `;
  }

  /**
   * Render certificates section
   */
  renderCertificatesSection() {
    const { certificates } = this.getCurrentConfig();
    return `
      <section class="certificates-section">
        <div class="container">
          <h2 class="section-title">${this.getText('certificates')}</h2>
          <p class="section-subtitle">${this.getText('certificates_subtitle')}</p>
          <div class="certificates-grid">
            ${certificates.map(cert => this.renderCertificateItem(cert)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Render certificate item
   */
  renderCertificateItem(cert) {
    return `
      <div class="certificate-item">
        <div class="certificate-icon">
          <i data-lucide="award"></i>
        </div>
        <div class="certificate-content">
          <h3 class="certificate-name">${cert.name}</h3>
          <p class="certificate-issuer">${cert.issuer}</p>
          <p class="certificate-date">${cert.date}</p>
          <p class="certificate-description">${cert.description}</p>
        </div>
      </div>
    `;
  }

  /**
   * Render languages section
   */
  renderLanguagesSection() {
    const { languages } = this.getCurrentConfig();
    return `
      <section class="languages-section">
        <div class="container">
          <h2 class="section-title">${this.getText('languages')}</h2>
          <p class="section-subtitle">${this.getText('languages_subtitle')}</p>
          <div class="languages-grid">
            ${languages.map(lang => this.renderLanguageItem(lang)).join('')}
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Render language item
   */
  renderLanguageItem(lang) {
    return `
      <div class="language-item">
        <h3 class="language-name">${lang.name}</h3>
        <p class="language-level">${lang.level}</p>
      </div>
    `;
  }

  /**
   * Render contact section
   */
  renderContactSection() {
    const { social } = this.getCurrentConfig();
    return `
      <section class="contact-section">
        <div class="container">
          <div class="contact-content">
            <h2 class="section-title">${this.getText('contact')}</h2>
            <p class="contact-text">
              ${this.getText('contact_text')} 
              <a href="${social.linkedin}" target="_blank" class="contact-link">${this.getText('contact_link')}</a> 
              ${this.getText('contact_end')}
            </p>
          </div>
        </div>
      </section>
    `;
  }

  /**
   * Render navigation
   */
  renderNavigation() {
    const { social } = this.getCurrentConfig();
    return `
      <nav class="bottom-navigation">
        <div class="nav-container">
          <a href="${social.github}" target="_blank" class="nav-link" title="GitHub">
            <i data-lucide="github"></i>
          </a>
          <a href="${social.linkedin}" target="_blank" class="nav-link" title="LinkedIn">
            <i data-lucide="linkedin"></i>
          </a>
        </div>
      </nav>
    `;
  }

  /**
   * Render back to top button
   */
  renderBackToTop() {
    return `
      <button id="backToTop" class="back-to-top" aria-label="Back to top">
        <i data-lucide="chevron-up"></i>
      </button>
    `;
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Language toggle event listeners
    const langEnBtn = document.getElementById('lang-en');
    const langZhBtn = document.getElementById('lang-zh');
    
    if (langEnBtn) {
      langEnBtn.addEventListener('click', () => {
        this.setLanguage('en');
      });
    }
    
    if (langZhBtn) {
      langZhBtn.addEventListener('click', () => {
        this.setLanguage('zh');
      });
    }
    
    // Global event listeners will be handled by individual modules
    console.log('Event listeners setup completed');
  }

  /**
   * Set language directly
   */
  setLanguage(language) {
    if (language !== this.currentLanguage) {
      this.currentLanguage = language;
      this.updateLanguageButtons();
      this.render();
      this.initializeIconsAfterRender();
      
      // Save language preference to localStorage
      localStorage.setItem('portfolio-language', this.currentLanguage);
      
      console.log(`Language switched to: ${this.currentLanguage}`);
    }
  }

  /**
   * Update language button states
   */
  updateLanguageButtons() {
    const langEnBtn = document.getElementById('lang-en');
    const langZhBtn = document.getElementById('lang-zh');
    
    if (langEnBtn && langZhBtn) {
      // Remove active class from both buttons
      langEnBtn.classList.remove('active');
      langZhBtn.classList.remove('active');
      
      // Add active class to current language button
      if (this.currentLanguage === 'en') {
        langEnBtn.classList.add('active');
      } else {
        langZhBtn.classList.add('active');
      }
    }
  }

  /**
   * Get current configuration based on language
   */
  getCurrentConfig() {
    return this.currentLanguage === 'zh' ? this.configZH : this.config;
  }

  /**
   * Load language preference from localStorage
   */
  loadLanguagePreference() {
    const savedLanguage = localStorage.getItem('portfolio-language');
    if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'zh')) {
      this.currentLanguage = savedLanguage;
    }
  }

  /**
   * Get translated text based on current language
   */
  getText(key) {
    const translations = {
      en: {
        'about': 'About',
        'education': 'Education',
        'experience': 'Experience',
        'projects': 'Projects',
        'projects_subtitle': 'I\'ve worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.',
        'tech_stack': 'Tech Stack',
        'tech_stack_subtitle': 'Technologies and tools I work with to build innovative solutions.',
        'certificates': 'Certificates & Awards',
        'certificates_subtitle': 'Recognition and achievements throughout my academic and professional journey.',
        'languages': 'Languages',
        'languages_subtitle': 'Communication skills across different languages and cultures.',
        'contact': 'Get in Touch',
        'contact_text': 'Want to chat? Feel free to reach out via',
        'contact_link': 'LinkedIn',
        'contact_end': 'and I\'ll respond whenever I can.',
        'full_stack_app': 'Full-Stack Web Application',
        'ai_tool': 'AI-Powered Automation Tool'
      },
      zh: {
        'about': '关于我',
        'education': '教育背景',
        'experience': '工作经历',
        'projects': '项目经验',
        'projects_subtitle': '我参与过各种项目，从简单的网站到复杂的Web应用程序。以下是我最喜欢的一些项目。',
        'tech_stack': '技术栈',
        'tech_stack_subtitle': '我用来构建创新解决方案的技术和工具。',
        'certificates': '证书与奖项',
        'certificates_subtitle': '我在学术和职业生涯中获得的认可和成就。',
        'languages': '语言能力',
        'languages_subtitle': '跨不同语言和文化的沟通技能。',
        'contact': '联系我',
        'contact_text': '想要与我联系吗？欢迎通过',
        'contact_link': 'LinkedIn',
        'contact_end': '联系我，我会尽快回复。',
        'full_stack_app': '全栈Web应用程序',
        'ai_tool': 'AI驱动的自动化工具'
      }
    };
    
    return translations[this.currentLanguage][key] || key;
  }
}

// Export to global scope
window.PortfolioApp = PortfolioApp;
