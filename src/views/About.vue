<template>
  <div class="about">
    <section class="page-header">
      <div class="container">
        <h1>关于我</h1>
        <p>了解更多关于我的信息</p>
      </div>
    </section>

    <section class="section intro-section">
      <div class="container">
        <div class="intro-grid">
          <div class="intro-image">
            <div class="avatar">👨‍💻</div>
          </div>
          <div class="intro-content">
            <h2>你好，我是张三</h2>
            <p class="intro-title">前端开发工程师</p>
            <p class="intro-text">
              我是一名充满热情的前端开发者，拥有 5 年的 Web 开发经验。
              专注于使用现代技术栈构建高质量、高性能的 Web 应用。
            </p>
            <p class="intro-text">
              我热爱学习新技术，享受解决复杂问题的过程，并致力于将创意转化为现实。
              在工作中，我注重代码质量、用户体验和团队协作。
            </p>
            <div class="social-links">
              <a href="https://github.com" target="_blank" class="social-link">
                💻 GitHub
              </a>
              <a href="https://linkedin.com" target="_blank" class="social-link">
                💼 LinkedIn
              </a>
              <a href="mailto:your.email@example.com" class="social-link">
                📧 Email
              </a>
              <a href="https://twitter.com" target="_blank" class="social-link">
                🐦 Twitter
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section skills-section">
      <div class="container">
        <h2 class="section-title">技能专长</h2>
        <div class="skills-grid">
          <div v-for="category in skillCategories" :key="category.name" class="skill-category">
            <h3>{{ category.name }}</h3>
            <div class="skills-list">
              <div v-for="skill in category.skills" :key="skill.name" class="skill-item">
                <div class="skill-header">
                  <span class="skill-name">{{ skill.name }}</span>
                  <span class="skill-percentage">{{ skill.level }}%</span>
                </div>
                <div class="skill-bar-container">
                  <div class="skill-bar" :style="{ width: skill.level + '%' }"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section experience-section">
      <div class="container">
        <h2 class="section-title">工作经历</h2>
        <div class="timeline">
          <div v-for="exp in experiences" :key="exp.id" class="timeline-item">
            <div class="timeline-marker"></div>
            <div class="timeline-content">
              <div class="timeline-date">{{ exp.period }}</div>
              <h3>{{ exp.position }}</h3>
              <h4>{{ exp.company }}</h4>
              <ul class="timeline-list">
                <li v-for="(task, index) in exp.tasks" :key="index">{{ task }}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section education-section">
      <div class="container">
        <h2 class="section-title">教育背景</h2>
        <div class="education-grid">
          <div v-for="edu in education" :key="edu.id" class="education-card">
            <div class="education-icon">🎓</div>
            <h3>{{ edu.degree }}</h3>
            <h4>{{ edu.school }}</h4>
            <p class="education-period">{{ edu.period }}</p>
            <p class="education-desc">{{ edu.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section interests-section">
      <div class="container">
        <h2 class="section-title">兴趣爱好</h2>
        <div class="interests-grid">
          <div v-for="interest in interests" :key="interest.name" class="interest-card">
            <div class="interest-icon">{{ interest.icon }}</div>
            <h3>{{ interest.name }}</h3>
            <p>{{ interest.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section contact-section">
      <div class="container">
        <h2 class="section-title">联系我</h2>
        <div class="contact-content">
          <p class="contact-intro">
            如果你想与我合作、交流技术或有任何问题，欢迎随时联系我！
          </p>
          <div class="contact-info">
            <div class="contact-item">
              <div class="contact-icon">📧</div>
              <div>
                <h4>邮箱</h4>
                <a href="mailto:your.email@example.com">your.email@example.com</a>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">📱</div>
              <div>
                <h4>微信</h4>
                <p>your_wechat_id</p>
              </div>
            </div>
            <div class="contact-item">
              <div class="contact-icon">📍</div>
              <div>
                <h4>位置</h4>
                <p>中国 · 北京</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const skillCategories = ref([
  {
    name: '前端框架',
    skills: [
      { name: 'Vue.js', level: 90 },
      { name: 'React', level: 85 },
      { name: 'TypeScript', level: 80 }
    ]
  },
  {
    name: '样式与UI',
    skills: [
      { name: 'CSS/Sass', level: 85 },
      { name: 'TailwindCSS', level: 80 },
      { name: 'Element Plus', level: 85 }
    ]
  },
  {
    name: '工程化',
    skills: [
      { name: 'Vite', level: 85 },
      { name: 'Webpack', level: 75 },
      { name: 'Git', level: 90 }
    ]
  },
  {
    name: '后端技术',
    skills: [
      { name: 'Node.js', level: 70 },
      { name: 'Express', level: 65 },
      { name: 'MySQL', level: 60 }
    ]
  }
])

const experiences = ref([
  {
    id: 1,
    position: '高级前端工程师',
    company: 'ABC 科技有限公司',
    period: '2023.06 - 至今',
    tasks: [
      '负责公司核心产品的前端架构设计和开发',
      '带领团队完成多个大型项目的交付，提升开发效率 30%',
      '推动前端工程化建设，建立完善的代码规范和 CI/CD 流程',
      '参与技术选型和架构评审，为团队提供技术指导'
    ]
  },
  {
    id: 2,
    position: '前端工程师',
    company: 'XYZ 互联网公司',
    period: '2021.03 - 2023.05',
    tasks: [
      '参与多个 Web 应用和移动端项目的开发',
      '优化应用性能，首屏加载时间减少 40%',
      '开发和维护公司内部组件库，提高代码复用率',
      '与设计师和后端工程师紧密合作，确保项目按时交付'
    ]
  },
  {
    id: 3,
    position: '初级前端工程师',
    company: 'DEF 软件公司',
    period: '2019.07 - 2021.02',
    tasks: [
      '负责公司官网和管理后台的开发和维护',
      '学习并掌握 Vue、React 等主流前端框架',
      '参与代码审查，提升代码质量',
      '协助团队完成项目需求分析和技术方案设计'
    ]
  }
])

const education = ref([
  {
    id: 1,
    degree: '计算机科学与技术 · 本科',
    school: '某某大学',
    period: '2015 - 2019',
    description: '主修课程包括数据结构、算法、操作系统、计算机网络等。在校期间积极参与编程竞赛和开源项目。'
  }
])

const interests = ref([
  {
    name: '开源贡献',
    icon: '💻',
    description: '积极参与开源社区，为多个知名项目贡献代码'
  },
  {
    name: '技术写作',
    icon: '✍️',
    description: '在个人博客和技术平台分享学习心得和开发经验'
  },
  {
    name: '摄影',
    icon: '📷',
    description: '喜欢用镜头记录生活中的美好瞬间'
  },
  {
    name: '阅读',
    icon: '📚',
    description: '热爱阅读技术书籍和人文社科类作品'
  }
])
</script>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 2rem;
  text-align: center;
}

.page-header h1 {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.page-header p {
  font-size: 1.2rem;
  opacity: 0.9;
}

.section {
  padding: 5rem 2rem;
}

.section:nth-child(even) {
  background: #f9fafb;
}

.section-title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  position: relative;
  color: #1f2937;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 4px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 2px;
}

.intro-grid {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 4rem;
  align-items: center;
  max-width: 1000px;
  margin: 0 auto;
}

.avatar {
  width: 250px;
  height: 250px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 8rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.intro-content h2 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.intro-title {
  font-size: 1.5rem;
  color: #667eea;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

.intro-text {
  color: #6b7280;
  line-height: 1.8;
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.social-links {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}

.social-link {
  padding: 0.75rem 1.5rem;
  background: #667eea;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s;
}

.social-link:hover {
  background: #764ba2;
  transform: translateY(-2px);
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.skill-category {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.skill-category h3 {
  font-size: 1.5rem;
  margin-bottom: 1.5rem;
  color: #1f2937;
}

.skills-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.skill-name {
  font-weight: 600;
  color: #374151;
}

.skill-percentage {
  color: #667eea;
  font-weight: 600;
}

.skill-bar-container {
  width: 100%;
  height: 8px;
  background: #e5e7eb;
  border-radius: 4px;
  overflow: hidden;
}

.skill-bar {
  height: 100%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  transition: width 1s ease-out;
}

.timeline {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
  padding-left: 2rem;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #e5e7eb;
}

.timeline-item {
  position: relative;
  margin-bottom: 3rem;
}

.timeline-marker {
  position: absolute;
  left: -2.5rem;
  top: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #667eea;
  border: 3px solid white;
  box-shadow: 0 0 0 3px #e5e7eb;
}

.timeline-content {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.timeline-date {
  color: #667eea;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.timeline-content h3 {
  font-size: 1.5rem;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.timeline-content h4 {
  font-size: 1.1rem;
  color: #6b7280;
  margin-bottom: 1rem;
}

.timeline-list {
  list-style: none;
  padding-left: 0;
}

.timeline-list li {
  color: #6b7280;
  line-height: 1.8;
  margin-bottom: 0.5rem;
  padding-left: 1.5rem;
  position: relative;
}

.timeline-list li::before {
  content: '▸';
  position: absolute;
  left: 0;
  color: #667eea;
}

.education-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

.education-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.education-icon {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.education-card h3 {
  font-size: 1.5rem;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.education-card h4 {
  font-size: 1.2rem;
  color: #667eea;
  margin-bottom: 0.5rem;
}

.education-period {
  color: #6b7280;
  margin-bottom: 1rem;
}

.education-desc {
  color: #6b7280;
  line-height: 1.6;
}

.interests-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.interest-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
  transition: transform 0.3s, box-shadow 0.3s;
}

.interest-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.interest-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.interest-card h3 {
  font-size: 1.25rem;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.interest-card p {
  color: #6b7280;
  line-height: 1.6;
}

.contact-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.contact-intro {
  font-size: 1.2rem;
  color: #6b7280;
  margin-bottom: 3rem;
  line-height: 1.8;
}

.contact-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.contact-item {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
  text-align: left;
}

.contact-icon {
  font-size: 2.5rem;
}

.contact-item h4 {
  font-size: 1.1rem;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.contact-item p,
.contact-item a {
  color: #6b7280;
  text-decoration: none;
}

.contact-item a:hover {
  color: #667eea;
}

@media (max-width: 968px) {
  .intro-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .avatar {
    margin: 0 auto;
  }

  .social-links {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .intro-content h2 {
    font-size: 2rem;
  }

  .avatar {
    width: 200px;
    height: 200px;
    font-size: 6rem;
  }

  .education-grid {
    grid-template-columns: 1fr;
  }
}
</style>
