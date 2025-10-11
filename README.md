# Personal Portfolio Website

A modern, professional portfolio website built with clean architecture and advanced engineering practices. Features modular design, separation of concerns, and enterprise-level code organization.

## 🚀 Live Demo

Visit the live website: [https://weihao0122.github.io](https://weihao0122.github.io)

## ✨ Features

- **🏗️ Modular Architecture** - Clean separation of concerns
- **📱 Responsive Design** - Perfect on all devices
- **⚡ Performance Optimized** - Fast loading and smooth animations
- **🎨 Modern UI/UX** - Professional design with accessibility
- **🔧 PWA Ready** - Service worker and offline support
- **📦 Zero Build Process** - Direct deployment to GitHub Pages
- **♿ Accessible** - WCAG compliant with keyboard navigation
- **🌐 SEO Optimized** - Meta tags and structured data

## 🛠️ Tech Stack

- **HTML5** - Semantic markup with accessibility
- **CSS3** - Modern styling with custom properties
- **JavaScript (ES6+)** - Modular, class-based architecture
- **Lucide Icons** - Beautiful, consistent iconography
- **PWA** - Progressive Web App capabilities

## 📁 Project Structure

```
├── index.html              # Main HTML entry point
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker
├── README.md               # Documentation
├── config/
│   └── data.js            # Centralized data configuration
├── css/
│   └── main.css           # Modern CSS with custom properties
└── js/
    ├── core.js            # Main application controller
    ├── ui.js              # UI management and DOM manipulation
    ├── animations.js      # Animation and transition handling
    ├── interactions.js    # User interaction management
    └── navigation.js      # Navigation and routing logic
```

## 🏗️ Architecture

### Separation of Concerns

- **Data Layer** (`config/data.js`) - Centralized data management
- **Presentation Layer** (`css/main.css`) - Styling and visual design
- **Logic Layer** (`js/`) - Modular JavaScript functionality
- **View Layer** (`index.html`) - HTML structure and content

### Module Organization

- **Core Module** - Application initialization and coordination
- **UI Module** - DOM manipulation and UI state management
- **Animation Module** - Smooth transitions and visual effects
- **Interaction Module** - User input handling and event management
- **Navigation Module** - Routing and section navigation

## 🎯 Sections

- **Hero Section** - Personal introduction with typewriter effect
- **About** - Detailed background and experience
- **Education** - Academic qualifications with timeline
- **Experience** - Professional work with detailed descriptions
- **Projects** - Featured projects with interactive cards
- **Tech Stack** - Skills organized by category
- **Certificates & Awards** - Achievements and recognition
- **Languages** - Language proficiency levels
- **Contact** - Professional contact information

## 🚀 Deployment

### GitHub Pages (Recommended)

1. **Push to Repository**

   ```bash
   git add .
   git commit -m "Deploy portfolio website"
   git push origin master
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Select "Deploy from a branch"
   - Choose `master` branch
   - Your site will be live at `https://yourusername.github.io`

### Local Development

```bash
# Using Python (if available)
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000

# Using VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

## 🎨 Customization

### Content Management

Edit `config/data.js` to update:

- Personal information and bio
- Education and experience details
- Project descriptions and links
- Skills and technologies
- Certificates and awards
- Contact information

### Styling

Modify `css/main.css` to customize:

- Color scheme and themes
- Typography and fonts
- Layout and spacing
- Animations and transitions
- Responsive breakpoints

### Functionality

Extend JavaScript modules:

- Add new interactive features
- Implement custom animations
- Create additional navigation options
- Integrate third-party services

## 🔧 Advanced Features

### Performance Optimizations

- Lazy loading for images and content
- Efficient event handling with throttling
- Optimized CSS with custom properties
- Minimal JavaScript footprint

### Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- High contrast support

### PWA Capabilities

- Offline functionality
- App-like experience
- Installable on mobile devices
- Background sync capabilities

## 📱 Browser Support

- **Chrome** 60+
- **Firefox** 55+
- **Safari** 12+
- **Edge** 79+
- **Mobile browsers** (iOS Safari, Chrome Mobile)

## 🧪 Testing

### Manual Testing

- Cross-browser compatibility
- Responsive design on various devices
- Accessibility with keyboard navigation
- Performance on slow connections

### Automated Testing

```bash
# Lighthouse audit
npx lighthouse http://localhost:8000 --output html

# Accessibility testing
npx axe-cli http://localhost:8000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Icons by [Lucide](https://lucide.dev/)
- Fonts by [Google Fonts](https://fonts.google.com/)
- Inspiration from modern web design principles
