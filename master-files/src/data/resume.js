export const personalInfo = {
  englishName: 'Ken',
  title: 'Graduate Student | MSc in Information Technology Management',
  github: 'https://github.com/weihao0122',
  bio: 'A passionate graduate student with expertise in full-stack development and system design. Recently graduated with MSc in Information Technology Management. Committed to creating elegant solutions and continuous learning.'
}

export const education = [
  {
    degree: 'MSc in Information Technology Management',
    school: 'Hong Kong Baptist University',
    location: 'Hong Kong',
    period: '2024.09 - 2025.10',
    description: 'Focus on information technology management, systems analysis, and project management',
  },
  {
    degree: 'B.E. in Software Engineering',
    school: 'Heilongjiang University',
    location: 'Harbin, China',
    period: '2020.09 - 2024.06',
    description: 'Major in Software Engineering'
  }
]

export const experience = [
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
]

export const projects = [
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
]

export const skills = {
  'Tech Stack': [
    { name: 'Vue.js', icon: 'vue' },
    { name: 'HTML', icon: 'html' },
    { name: 'JavaScript', icon: 'javascript' },
    { name: 'CSS', icon: 'css' },
    { name: 'Node.js', icon: 'nodejs' },
    { name: 'SQL', icon: 'sql' },
    { name: 'MySQL', icon: 'mysql' },
    { name: 'MongoDB', icon: 'mongodb' },
    { name: 'Spring Boot', icon: 'spring' },
    { name: 'Nginx', icon: 'nginx' },
    { name: 'MyBatis', icon: 'mybatis' },
    { name: 'Python', icon: 'python' }
  ],
  'Core Competencies': [
    { name: 'SDLC', icon: 'sdlc' },
    { name: 'System Design', icon: 'system' },
    { name: 'Data Integration', icon: 'data' },
    { name: 'Process Automation', icon: 'automation' }
  ],
  'Development Tools': [
    { name: 'Visual Studio Code', icon: 'vscode' },
    { name: 'IntelliJ IDEA', icon: 'intellij' },
    { name: 'Git', icon: 'git' },
    { name: 'Maven', icon: 'maven' },
    { name: 'Postman', icon: 'postman' },
    { name: 'Microsoft Visio', icon: 'visio' }
  ]
}

export const certificates = [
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
]

export const languages = [
  { name: 'Cantonese', level: 'Fluent', flag: '🇭🇰' },
  { name: 'Mandarin', level: 'Native', flag: '🇨🇳' },
  { name: 'English', level: 'Fluent', flag: '🇺🇸' }
]

export const socialLinks = {
  github: 'https://github.com/weihao0122',
  linkedin: 'https://linkedin.com/in/weihao-hong',
}

export const githubStats = {
  repositories: 8,
  totalForks: 3,
  contributions: 120,
  languages: ['JavaScript', 'Python', 'Vue', 'Node.js', 'SQL'],
  topRepositories: [
    {
      name: 'restaurant-booking',
      description: 'Real-time restaurant reservation system',
      language: 'JavaScript'
    },
    {
      name: 'event-planning-bot',
      description: 'AI-powered intelligent scheduling assistant',
      language: 'Python'
    },
    {
      name: 'weihao0122.github.io',
      description: 'Personal portfolio website',
      language: 'Vue'
    }
  ]
}