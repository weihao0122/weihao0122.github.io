/**
 * Portfolio Data Configuration
 * Centralized data management for the portfolio website
 */

const PortfolioData = {
  // Personal Information
  personal: {
    name: 'Ken',
    title: 'Graduate Student | MSc in Information Technology Management',
    bio: 'A passionate graduate student aspiring to become a full-stack engineer with expertise in full-stack development and system design. Recently graduated with MSc in Information Technology Management from Hong Kong Baptist University.',
    description: 'I specialize in building robust web applications using modern technologies like Vue.js, Node.js, and MongoDB. With experience in both academic research and industry practice, I\'m committed to creating elegant solutions that bridge technology and real-world problems.'
  },

  // About Section
  about: {
    paragraphs: [
      'I\'m a graduate student who completed my Bachelor\'s degree in Software Engineering at Heilongjiang University and recently graduated with my Master\'s degree in Information Technology Management from Hong Kong Baptist University.',
      'My journey in technology began with a strong foundation in software engineering, where I developed a passion for problem-solving and system design. Through my internship at China CITIC Financial AMC International Holdings Ltd., I gained valuable experience in enterprise-level system design and database optimization, working with substantial asset data valued at approximately HKD 13 million. This experience has strengthened my aspiration to become a comprehensive full-stack engineer.',
      'I believe in the power of technology to solve real-world problems. From building AI-powered event planning bots to developing comprehensive restaurant management systems, I enjoy tackling complex challenges and delivering elegant, user-friendly solutions. When I\'m not coding, you\'ll find me exploring new technologies, contributing to open source projects, or learning about the latest trends in software development.'
    ]
  },

  // Education Data
  education: [
    {
      degree: 'MSc in Information Technology Management',
      school: 'Hong Kong Baptist University',
      location: 'Hong Kong',
      period: '2024.09 - 2025.10',
      description: 'Focus on information technology management, systems analysis, and project management'
    },
    {
      degree: 'B.E. in Software Engineering',
      school: 'Heilongjiang University',
      location: 'Harbin, China',
      period: '2020.09 - 2024.06',
      description: 'Major in Software Engineering'
    }
  ],

  // Experience Data
  experience: [
    {
      title: 'IT Intern',
      company: 'China CITIC Financial AMC International Holdings Ltd.',
      location: 'Hong Kong',
      period: '2025.06 - 2025.10',
      type: 'Internship',
      description: [
        'Designed database structures and developed SQL scripts to consolidate asset data from multiple subsidiaries, efficiently completing fixed asset inventory and verification valued at approximately HKD 13 million, providing robust support for asset optimization and disposal decisions.',
        'Participated in requirements analysis and user research for the company\'s new core business system, collaborating with senior colleagues to identify user pain points, collect feedback from business users, document feature requirements, and assist in preparing business requirement documents.',
        'Developed automation scripts for routine IT operations (such as scheduled WinSCP tasks), and assisted colleagues with daily IT support tasks including user account management and device configuration, improving operational efficiency and team collaboration.'
      ],
      technologies: ['SQL', 'Python', 'System Analysis', 'Project Management', 'WinSCP', 'IT Operations']
    }
  ],

  // Projects Data
  projects: [
    {
      title: 'Restaurant Reservation System',
      period: '2025.04 - 2025.05',
      role: 'Team Leader',
      description: 'Led a team in project planning, workflow design, requirements definition, and coordination to deliver a real-time table reservation platform. Developed RESTful APIs with Node.js and MongoDB, enhanced system performance (MongoDB index and API caching), resolved data conflicts during concurrent user operations.',
      technologies: ['Node.js', 'MongoDB', 'Vue.js', 'RESTful API'],
      github: 'https://github.com/weihao0122/TableEase'
    },
    {
      title: 'Intelligent Event-planning Bot',
      period: '2025.02 - 2025.03',
      role: 'Team Leader',
      description: 'Led a team in project planning, workflow design, requirements analysis, and task allocation to build an intelligent event-planning bot. Designed and implemented a ChatGPT-powered scheduling algorithm and high-availability solution using Docker and Azure, ensuring timely and reliable product delivery.',
      technologies: ['Python', 'ChatGPT API', 'Docker', 'Azure'],
      github: 'https://github.com/weihao0122/COMP7940-GroupI'
    }
  ],

  // Skills Data
  skills: {
    'Tech Stack': [
      { name: 'Vue.js', icon: 'globe' },
      { name: 'HTML', icon: 'file-text' },
      { name: 'JavaScript', icon: 'terminal' },
      { name: 'CSS', icon: 'file-text' },
      { name: 'Node.js', icon: 'server' },
      { name: 'SQL', icon: 'database' },
      { name: 'MySQL', icon: 'database' },
      { name: 'MongoDB', icon: 'database' },
      { name: 'Spring Boot', icon: 'server' },
      { name: 'Nginx', icon: 'server' },
      { name: 'MyBatis', icon: 'database' },
      { name: 'Python', icon: 'terminal' }
    ],
    'Core Competencies': [
      { name: 'SDLC', icon: 'settings' },
      { name: 'System Design', icon: 'monitor' },
      { name: 'Data Integration', icon: 'database' },
      { name: 'Process Automation', icon: 'zap' }
    ],
    'Development Tools': [
      { name: 'Visual Studio Code', icon: 'terminal' },
      { name: 'IntelliJ IDEA', icon: 'terminal' },
      { name: 'Git', icon: 'git-branch' },
      { name: 'Maven', icon: 'package' },
      { name: 'Postman', icon: 'terminal' },
      { name: 'Microsoft Visio', icon: 'monitor' }
    ]
  },

  // Certificates Data
  certificates: [
    {
      name: 'HKBU Merit Scholarship',
      issuer: 'Hong Kong Baptist University',
      date: 'Semester 2 of 2024-2025',
      description: 'Academic Excellence Scholarship'
    },
    {
      name: 'Certificate of Software Designer',
      issuer: 'Ministry of Education of China',
      date: '2023',
      description: 'National Software Designer Professional Qualification'
    },
    {
      name: 'Alibaba Cloud Artificial Intelligence Assistant Engineer Certification',
      issuer: 'Alibaba Cloud',
      date: '2022',
      description: 'Artificial Intelligence Technology Certification'
    },
    {
      name: 'National Computer Rank Examination Level 4 Certificate',
      issuer: 'Ministry of Education of China',
      date: '2022',
      description: 'Database Engineer Certification'
    },
    {
      name: 'First Prize in the 14th National College Mathematics Competition',
      issuer: 'Chinese Mathematical Society',
      date: '2021',
      description: 'Award for outstanding performance in mathematics competition'
    },
    {
      name: 'Third-class Scholarship',
      issuer: 'Heilongjiang University',
      date: '2020-2021 & 2021-2022 Academic Years',
      description: 'Award for academic achievement'
    }
  ],

  // Languages Data
  languages: [
    { name: 'Cantonese', level: 'Fluent' },
    { name: 'Mandarin', level: 'Native' },
    { name: 'English', level: 'Fluent' }
  ],

  // Social Links
  social: {
    github: 'https://github.com/weihao0122',
    linkedin: 'https://linkedin.com/in/weihao-hong'
  }
};

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PortfolioData;
} else {
  window.PortfolioData = PortfolioData;
}
