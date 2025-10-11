<template>
  <div class="min-h-screen bg-white">
    <!-- Main Content -->
    <div class="max-w-5xl mx-auto px-8 py-24">
      <!-- Hero Section -->
      <div class="mb-20">
        <h1 class="text-6xl md:text-7xl font-bold text-black mb-10 leading-tight">
          Hi, I'm {{ personalInfo.englishName }}.
        </h1>
        
        <div class="text-xl text-gray-700 leading-relaxed space-y-8">
          <p>
            A passionate graduate student aspiring to become a full-stack engineer with expertise in full-stack development and system design. 
            Recently graduated with MSc in Information Technology Management from Hong Kong Baptist University.
          </p>
          
          <p>
            I specialize in building robust web applications using modern technologies like Vue.js, Node.js, and MongoDB. 
            With experience in both academic research and industry practice, I'm committed to creating elegant solutions 
            that bridge technology and real-world problems.
          </p>
        </div>
      </div>
          
      <!-- About Section -->
      <section class="py-20 relative">
        <!-- 简洁分隔线 -->
        <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gray-300"></div>
        <h2 class="text-4xl font-bold text-black mb-12">About</h2>
        <div class="text-xl text-gray-700 leading-relaxed space-y-8">
          <p>
            I'm a graduate student who completed my Bachelor's degree in Software Engineering 
            at Heilongjiang University and recently graduated with my Master's degree in Information Technology Management 
            from Hong Kong Baptist University.
          </p>
          
          <p>
            My journey in technology began with a strong foundation in software engineering, where I developed a passion 
            for problem-solving and system design. Through my internship at China CITIC Financial AMC International Holdings Ltd., 
            I gained valuable experience in enterprise-level system design and database optimization, working with substantial 
            asset data valued at approximately HKD 13 million. This experience has strengthened my aspiration to become a 
            comprehensive full-stack engineer.
          </p>
          
          <p>
            I believe in the power of technology to solve real-world problems. From building AI-powered event planning bots 
            to developing comprehensive restaurant management systems, I enjoy tackling complex challenges and delivering 
            elegant, user-friendly solutions. When I'm not coding, you'll find me exploring new technologies, 
            contributing to open source projects, or learning about the latest trends in software development.
          </p>
          
          </div>
      </section>
      
      <!-- Education Section -->
      <section class="py-20 relative">
        <!-- 简洁分隔线 -->
        <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gray-300"></div>
        <h2 class="text-4xl font-bold text-black mb-16">Education</h2>
        
        <!-- Timeline -->
        <div class="relative">
          <div class="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300"></div>
          
          <!-- Education Items -->
          <div v-for="edu in education" :key="edu.degree" class="relative flex items-start mb-12">
            <div class="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center z-10">
              <GraduationCap class="w-8 h-8 text-white" />
            </div>
            <div class="ml-8 flex-1">
              <div class="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div class="flex items-center justify-between mb-4">
                  <div>
                    <h3 class="text-xl font-bold text-black mb-2">{{ edu.degree }}</h3>
                    <p class="text-gray-600">{{ edu.school }}</p>
                    <p class="text-gray-500 text-sm">{{ edu.location }}</p>
                  </div>
                  <span class="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">{{ edu.period }}</span>
                </div>
                <p class="text-gray-700 mb-2">{{ edu.description }}</p>
          </div>
        </div>
      </div>
      </div>
    </section>
    
      <!-- Experience Section -->
      <section class="py-20 bg-gray-50 relative">
        <!-- 简洁分隔线 -->
        <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gray-400"></div>
        <h2 class="text-4xl font-bold text-black mb-16">Experience</h2>
        
        <!-- Timeline -->
        <div class="relative">
          <div class="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300"></div>
          
          <!-- Experience Items -->
          <div v-for="exp in experience" :key="exp.title" class="relative flex items-start mb-12">
            <div class="flex-shrink-0 w-16 h-16 bg-green-600 rounded-full flex items-center justify-center z-10">
              <Briefcase class="w-8 h-8 text-white" />
            </div>
            <div class="ml-8 flex-1">
              <div class="bg-white rounded-lg p-6 border border-gray-200">
                <div class="flex items-center justify-between mb-4">
                  <div>
                    <h3 class="text-xl font-bold text-black mb-2">{{ exp.title }}</h3>
                    <p class="text-gray-600">{{ exp.company }}</p>
                    <p class="text-gray-500 text-sm">{{ exp.location }}</p>
                  </div>
                  <span class="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">{{ exp.period }}</span>
                </div>
                <ul class="text-gray-700 space-y-2 mb-4">
                  <li v-for="desc in exp.description" :key="desc" class="flex items-start">
                    <span class="text-blue-600 mr-2 mt-1">•</span>
                    <span class="text-sm">{{ desc }}</span>
                  </li>
                </ul>
                <div class="flex flex-wrap gap-2">
                  <span v-for="tech in exp.technologies" :key="tech" 
                        class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                    {{ tech }}
                  </span>
          </div>
          </div>
          </div>
        </div>
      </div>
    </section>
    
      <!-- Projects Section -->
      <section class="py-20 relative">
        <!-- 简洁分隔线 -->
        <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gray-300"></div>
        <h2 class="text-4xl font-bold text-black mb-6">Projects</h2>
        <p class="text-xl text-gray-600 mb-16">I've worked on a variety of projects, from simple websites to complex web applications. Here are a few of my favorites.</p>
        
        <!-- Projects Timeline -->
        <div class="relative">
          <div class="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300"></div>
          
          <!-- Project 1 -->
          <div class="relative flex items-start mb-12">
            <div class="flex-shrink-0 w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center z-10">
              <Code class="w-8 h-8 text-white" />
            </div>
            <div class="ml-8 flex-1">
              <a :href="projects[0].github" target="_blank" class="block">
                <div class="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-lg hover:border-blue-300 hover:bg-white transition-all duration-300 cursor-pointer group">
                  <div class="flex items-center justify-between mb-4">
                    <div>
                      <h3 class="text-xl font-bold text-black mb-2 group-hover:text-blue-600 transition-colors">Restaurant Reservation System</h3>
                      <p class="text-gray-600">Team Leader - Full-Stack Web Application</p>
                    </div>
                    <div class="flex items-center space-x-2">
                      <span class="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">2025.04 - 2025.05</span>
                      <ChevronRight class="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                    </div>
                  </div>
                <p class="text-gray-700 mb-4">
                  Led a team in project planning, workflow design, requirements definition, and coordination to deliver a real-time table reservation platform. Developed RESTful APIs with Node.js and MongoDB, enhanced system performance (MongoDB index and API caching), resolved data conflicts during concurrent user operations.
                </p>
                <div class="flex flex-wrap gap-2">
                  <span v-for="tech in projects[0].technologies" :key="tech" 
                        class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                {{ tech }}
              </span>
                </div>
                </div>
              </a>
            </div>
        </div>
        
          <!-- Project 2 -->
          <div class="relative flex items-start mb-12">
            <div class="flex-shrink-0 w-16 h-16 bg-green-600 rounded-full flex items-center justify-center z-10">
              <Bot class="w-8 h-8 text-white" />
            </div>
            <div class="ml-8 flex-1">
              <a :href="projects[1].github" target="_blank" class="block">
                <div class="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-lg hover:border-green-300 hover:bg-white transition-all duration-300 cursor-pointer group">
                  <div class="flex items-center justify-between mb-4">
                    <div>
                      <h3 class="text-xl font-bold text-black mb-2 group-hover:text-green-600 transition-colors">Intelligent Event-planning Bot</h3>
                      <p class="text-gray-600">Team Leader - AI-Powered Automation Tool</p>
                    </div>
                    <div class="flex items-center space-x-2">
                      <span class="px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-sm">2025.02 - 2025.03</span>
                      <ChevronRight class="w-5 h-5 text-gray-400 group-hover:text-green-600 transition-colors" />
                    </div>
            </div>
                <p class="text-gray-700 mb-4">
                  Led a team in project planning, workflow design, requirements analysis, and task allocation to build an intelligent event-planning bot. Designed and implemented a ChatGPT-powered scheduling algorithm and high-availability solution using Docker and Azure, ensuring timely and reliable product delivery.
                </p>
                <div class="flex flex-wrap gap-2">
                  <span v-for="tech in projects[1].technologies" :key="tech" 
                        class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                {{ tech }}
              </span>
                </div>
            </div>
              </a>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Tech Stack Section -->
      <section class="py-20 bg-gray-50 relative">
        <!-- 简洁分隔线 -->
        <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gray-400"></div>
        <h2 class="text-4xl font-bold text-black mb-6">Tech Stack</h2>
        <p class="text-xl text-gray-600 mb-16">Technologies and tools I work with to build innovative solutions.</p>
        
        <!-- Tech Stack Grid -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div v-for="(skillGroup, category) in skills" :key="category">
            <h3 class="text-xl font-semibold text-black mb-6 text-center">{{ category }}</h3>
            <div class="grid grid-cols-2 gap-4">
              <div v-for="skill in skillGroup" :key="skill.name" 
                   class="bg-white rounded-lg p-4 text-center border border-gray-200 hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                  <component :is="getSkillIcon(skill.name)" class="w-6 h-6 text-blue-600" />
                </div>
                <h4 class="font-medium text-black text-sm">{{ skill.name }}</h4>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Certificates & Awards -->
      <section class="py-20 relative">
        <!-- 简洁分隔线 -->
        <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gray-300"></div>
        <h2 class="text-4xl font-bold text-black mb-6">Certificates & Awards</h2>
        <p class="text-xl text-gray-600 mb-16">Recognition and achievements throughout my academic and professional journey.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div v-for="cert in certificates" :key="cert.name" 
               class="bg-gray-50 rounded-lg p-6 border border-gray-200 hover:shadow-md transition-shadow">
            <div class="flex items-start gap-4">
              <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award class="w-6 h-6 text-yellow-600" />
              </div>
              <div class="flex-1">
                <h3 class="font-semibold text-black mb-2">{{ cert.name }}</h3>
                <p class="text-blue-600 text-sm mb-1">{{ cert.issuer }}</p>
                <p class="text-gray-500 text-sm mb-2">{{ cert.date }}</p>
                <p class="text-gray-700 text-sm">{{ cert.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- Languages -->
      <section class="py-20 bg-gray-50 relative">
        <!-- 简洁分隔线 -->
        <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gray-400"></div>
        <h2 class="text-4xl font-bold text-black mb-6">Languages</h2>
        <p class="text-xl text-gray-600 mb-16">Communication skills across different languages and cultures.</p>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div v-for="lang in languages" :key="lang.name" 
                         class="bg-white rounded-lg p-6 border border-gray-200 text-center hover:shadow-md transition-shadow">
                      <h3 class="text-lg font-semibold text-black mb-2">{{ lang.name }}</h3>
                      <p class="text-blue-600 font-medium">{{ lang.level }}</p>
                    </div>
        </div>
      </section>
      
      <!-- Contact Section -->
      <section class="py-20 relative">
        <!-- 简洁分隔线 -->
        <div class="absolute top-0 left-1/2 transform -translate-x-1/2 w-16 h-0.5 bg-gray-300"></div>
        <div class="text-center">
          <h2 class="text-4xl font-bold text-black mb-6">Get in Touch</h2>
          <p class="text-xl text-gray-600 mb-12">
            Want to chat? Feel free to reach out via 
            <a :href="socialLinks.linkedin" target="_blank" class="text-blue-600 hover:text-blue-800 underline font-medium">LinkedIn</a> 
            and I'll respond whenever I can.
          </p>
        </div>
      </section>
      
    </div>
    
    <!-- Professional Bottom Navigation -->
    <div class="fixed bottom-8 left-1/2 transform -translate-x-1/2">
      <div class="flex items-center space-x-3 bg-white rounded-full px-4 py-2 shadow-lg border border-gray-200">
        <a :href="socialLinks.github" target="_blank" class="p-2 text-gray-600 hover:text-gray-800 transition-colors" title="GitHub">
          <Github class="w-5 h-5" />
        </a>
        <a :href="socialLinks.linkedin" target="_blank" class="p-2 text-gray-600 hover:text-blue-600 transition-colors" title="LinkedIn">
          <Linkedin class="w-5 h-5" />
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Github, Linkedin, Mail, GraduationCap, Briefcase, Code, Bot, ChevronRight, Award, FileText, Globe, Terminal, Database, Server, Wrench, GitBranch, Package, Zap, Monitor, Settings } from 'lucide-vue-next'
import { personalInfo, projects, skills, certificates, languages, socialLinks, education, experience } from '@/data/resume.js'

const totalSkills = computed(() => {
  return Object.values(skills).reduce((total, skillGroup) => total + skillGroup.length, 0)
})

// 技术图标映射函数
const getSkillIcon = (skillName) => {
  const iconMap = {
    // Tech Stack
    'Vue.js': Globe,
    'HTML': FileText,
    'JavaScript': Terminal,
    'CSS': FileText,
    'Node.js': Server,
    'SQL': Database,
    'MySQL': Database,
    'MongoDB': Database,
    'Spring Boot': Server,
    'Nginx': Server,
    'MyBatis': Database,
    'Python': Terminal,
    
    // Core Competencies
    'SDLC': Settings,
    'System Design': Monitor,
    'Data Integration': Database,
    'Process Automation': Zap,
    
    // Development Tools
    'Visual Studio Code': Terminal,
    'IntelliJ IDEA': Terminal,
    'Git': GitBranch,
    'Maven': Package,
    'Postman': Terminal,
    'Microsoft Visio': Monitor
  }
  
  return iconMap[skillName] || Code
}
</script>

<style scoped>
/* Clean, minimal styling */
</style>