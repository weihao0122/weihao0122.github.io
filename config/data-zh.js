/**
 * 中文版作品集数据配置
 * 集中管理作品集网站的中文数据
 */

const PortfolioDataZH = {
  // 个人信息
  personal: {
    name: 'Ken',
    title: '研究生 | 信息技术管理硕士',
    bio: '我是一位充满热情的研究生，致力于成为全栈工程师，在全栈开发和系统设计方面具有专业知识。最近从香港浸会大学获得信息技术管理硕士学位。',
    description: '我专注于使用Vue.js、Node.js和MongoDB等现代技术构建强大的Web应用程序。在学术研究和行业实践方面都有经验，我致力于创造优雅的解决方案，将技术与现实世界的问题联系起来。'
  },

  // 关于部分
  about: {
    paragraphs: [
      '我是一名研究生，在黑龙江大学完成了软件工程学士学位，最近从香港浸会大学获得了信息技术管理硕士学位。',
      '我的技术之旅始于软件工程的坚实基础，在那里我培养了对问题解决和系统设计的热情。通过在中国中信金融资产管理国际控股有限公司的实习，我在企业级系统设计和数据库优化方面获得了宝贵经验，处理了价值约1300万港元的重大资产数据。这一经历加强了我成为全面全栈工程师的愿望。',
      '我相信技术解决现实世界问题的力量。从构建AI驱动的事件规划机器人到开发全面的餐厅管理系统，我喜欢应对复杂挑战并提供优雅、用户友好的解决方案。当我不编程时，你会发现我在探索新技术、为开源项目做贡献，或学习软件开发的最新趋势。'
    ]
  },

  // 教育数据
  education: [
    {
      degree: '信息技术管理硕士',
      school: '香港浸会大学',
      location: '香港',
      period: '2024.09 - 2025.10',
      description: '专注于信息技术管理、系统分析和项目管理'
    },
    {
      degree: '软件工程学士',
      school: '黑龙江大学',
      location: '哈尔滨，中国',
      period: '2020.09 - 2024.06',
      description: '软件工程专业'
    }
  ],

  // 经验数据
  experience: [
    {
      title: 'IT实习生',
      company: '中国中信金融资产管理国际控股有限公司',
      location: '香港',
      period: '2025.06 - 2025.10',
      type: '实习',
      description: [
        '设计数据库结构并开发SQL脚本，整合来自多个子公司的资产数据，高效完成价值约1300万港元的固定资产盘点和验证，为资产优化和处置决策提供有力支持。',
        '参与公司新核心业务系统的需求分析和用户研究，与资深同事合作识别用户痛点，收集业务用户反馈，记录功能需求，协助准备业务需求文档。',
        '为常规IT操作开发自动化脚本（如定时WinSCP任务），并协助同事进行日常IT支持任务，包括用户账户管理和设备配置，提高运营效率和团队协作。'
      ],
      technologies: ['SQL', 'Python', '系统分析', '项目管理', 'WinSCP', 'IT运营']
    }
  ],

  // 项目数据
  projects: [
    {
      title: '餐厅预订系统',
      period: '2025.04 - 2025.05',
      role: '团队负责人',
      description: '领导团队进行项目规划、工作流程设计、需求定义和协调，交付实时餐桌预订平台。使用Node.js和MongoDB开发RESTful API，提升系统性能（MongoDB索引和API缓存），解决并发用户操作期间的数据冲突。',
      technologies: ['Node.js', 'MongoDB', 'Vue.js', 'RESTful API'],
      github: 'https://github.com/weihao0122/TableEase'
    },
    {
      title: '智能活动规划机器人',
      period: '2025.02 - 2025.03',
      role: '团队负责人',
      description: '领导团队进行项目规划、工作流程设计、需求分析和任务分配，构建智能活动规划机器人。设计并实现基于ChatGPT的调度算法和使用Docker和Azure的高可用性解决方案，确保及时可靠的产品交付。',
      technologies: ['Python', 'ChatGPT API', 'Docker', 'Azure'],
      github: 'https://github.com/weihao0122/COMP7940-GroupI'
    }
  ],

  // 技能数据
  skills: {
    '技术栈': [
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
    '核心能力': [
      { name: '软件开发生命周期', icon: 'settings' },
      { name: '系统设计', icon: 'monitor' },
      { name: '数据集成', icon: 'database' },
      { name: '流程自动化', icon: 'zap' }
    ],
    '开发工具': [
      { name: 'Visual Studio Code', icon: 'terminal' },
      { name: 'IntelliJ IDEA', icon: 'terminal' },
      { name: 'Git', icon: 'git-branch' },
      { name: 'Maven', icon: 'package' },
      { name: 'Postman', icon: 'terminal' },
      { name: 'Microsoft Visio', icon: 'monitor' }
    ]
  },

  // 证书数据
  certificates: [
    {
      name: '香港浸会大学优异奖学金',
      issuer: '香港浸会大学',
      date: '2024-2025学年第二学期',
      description: '学术卓越奖学金'
    },
    {
      name: '软件设计师证书',
      issuer: '中华人民共和国教育部',
      date: '2023年',
      description: '国家软件设计师职业资格'
    },
    {
      name: '阿里云人工智能助理工程师认证',
      issuer: '阿里云',
      date: '2025年',
      description: '人工智能技术认证'
    },
    {
      name: '全国计算机等级考试四级证书',
      issuer: '中华人民共和国教育部',
      date: '2023年',
      description: '数据库工程师认证'
    },
    {
      name: '第十四届全国大学生数学竞赛一等奖',
      issuer: '中国数学会',
      date: '2023年',
      description: '数学竞赛一等奖'
    },
    {
      name: '三等奖学金',
      issuer: '黑龙江大学',
      date: '2020-2021 & 2021-2022学年',
      description: '学术卓越奖学金'
    }
  ],

  // 语言数据
  languages: [
    { name: '粤语', level: '流利' },
    { name: '普通话', level: '母语' },
    { name: '英语', level: '流利' }
  ],

  // 社交链接
  social: {
    github: 'https://github.com/weihao0122',
    linkedin: 'https://linkedin.com/in/weihao-hong'
  }
};

// 导出供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PortfolioDataZH;
} else {
  window.PortfolioDataZH = PortfolioDataZH;
}
