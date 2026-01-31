<template>
  <div class="portfolio">
    <section class="page-header">
      <div class="container">
        <h1>作品集</h1>
        <p>这里展示了我参与和完成的一些项目作品</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filter-tabs">
          <button 
            v-for="category in categories" 
            :key="category"
            :class="['filter-btn', { active: activeCategory === category }]"
            @click="activeCategory = category"
          >
            {{ category }}
          </button>
        </div>

        <div class="projects-grid">
          <div 
            v-for="project in filteredProjects" 
            :key="project.id" 
            class="project-card"
          >
            <div class="project-image" :style="{ background: project.color }">
              <span class="project-icon">{{ project.icon }}</span>
            </div>
            <div class="project-content">
              <div class="project-category">{{ project.category }}</div>
              <h3>{{ project.title }}</h3>
              <p>{{ project.description }}</p>
              <div class="project-tech">
                <span v-for="tech in project.technologies" :key="tech" class="tech-tag">
                  {{ tech }}
                </span>
              </div>
              <div class="project-links">
                <a v-if="project.demo" :href="project.demo" class="project-link" target="_blank">
                  🔗 在线演示
                </a>
                <a v-if="project.github" :href="project.github" class="project-link" target="_blank">
                  💻 源码
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const activeCategory = ref('全部')

const categories = ref(['全部', 'Web应用', '移动端', '开源项目', '其他'])

const projects = ref([
  {
    id: 1,
    title: '电商平台',
    category: 'Web应用',
    description: '一个功能完整的电商平台，包含商品展示、购物车、订单管理、支付集成等功能。采用微前端架构，支持多端适配。',
    icon: '🛒',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    technologies: ['Vue3', 'Pinia', 'Element Plus', 'Vite'],
    demo: 'https://example.com',
    github: 'https://github.com'
  },
  {
    id: 2,
    title: '任务管理系统',
    category: 'Web应用',
    description: '团队协作工具，支持项目管理、任务分配、进度跟踪、实时通知。提供看板视图、列表视图等多种展示方式。',
    icon: '✅',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    technologies: ['React', 'TypeScript', 'Ant Design', 'WebSocket'],
    demo: 'https://example.com',
    github: 'https://github.com'
  },
  {
    id: 3,
    title: '数据可视化平台',
    category: 'Web应用',
    description: '企业级数据分析平台，提供丰富的图表组件和自定义报表功能。支持实时数据更新和交互式数据探索。',
    icon: '📊',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    technologies: ['Vue3', 'ECharts', 'D3.js', 'WebGL'],
    demo: 'https://example.com',
    github: 'https://github.com'
  },
  {
    id: 4,
    title: '在线教育平台',
    category: 'Web应用',
    description: '在线学习平台，支持视频课程、直播教学、作业提交、在线考试等功能。提供学习进度跟踪和个性化推荐。',
    icon: '📚',
    color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    technologies: ['Vue3', 'Nuxt3', 'TailwindCSS', 'Video.js'],
    demo: 'https://example.com',
    github: null
  },
  {
    id: 5,
    title: '天气预报 App',
    category: '移动端',
    description: '跨平台天气应用，提供实时天气、未来预报、空气质量等信息。支持多城市管理和天气预警推送。',
    icon: '🌤️',
    color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    technologies: ['React Native', 'Redux', 'Expo'],
    demo: null,
    github: 'https://github.com'
  },
  {
    id: 6,
    title: '记账小程序',
    category: '移动端',
    description: '简洁的记账工具，支持多账本管理、分类统计、图表分析。提供预算管理和账单提醒功能。',
    icon: '💰',
    color: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    technologies: ['微信小程序', 'Vant Weapp', 'ECharts'],
    demo: null,
    github: 'https://github.com'
  },
  {
    id: 7,
    title: 'UI 组件库',
    category: '开源项目',
    description: '基于 Vue3 的轻量级 UI 组件库，提供常用的表单、数据展示、反馈等组件。支持主题定制和按需引入。',
    icon: '🎨',
    color: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    technologies: ['Vue3', 'TypeScript', 'Vite', 'Vitest'],
    demo: 'https://example.com',
    github: 'https://github.com'
  },
  {
    id: 8,
    title: 'Markdown 编辑器',
    category: '开源项目',
    description: '功能强大的 Markdown 编辑器，支持实时预览、语法高亮、图片上传。提供多种主题和导出格式。',
    icon: '📝',
    color: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
    technologies: ['Vue3', 'CodeMirror', 'Marked.js'],
    demo: 'https://example.com',
    github: 'https://github.com'
  },
  {
    id: 9,
    title: '个人博客主题',
    category: '其他',
    description: '简洁优雅的博客主题，支持文章分类、标签、搜索、评论等功能。响应式设计，SEO 友好。',
    icon: '✍️',
    color: 'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    technologies: ['VitePress', 'Vue3', 'Markdown'],
    demo: 'https://example.com',
    github: 'https://github.com'
  }
])

const filteredProjects = computed(() => {
  if (activeCategory.value === '全部') {
    return projects.value
  }
  return projects.value.filter(p => p.category === activeCategory.value)
})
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
  padding: 4rem 2rem;
}

.filter-tabs {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.75rem 1.5rem;
  background: white;
  border: 2px solid #e5e7eb;
  border-radius: 50px;
  font-size: 1rem;
  font-weight: 600;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.filter-btn.active {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

.project-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}

.project-image {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.project-icon {
  font-size: 5rem;
}

.project-content {
  padding: 1.5rem;
}

.project-category {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: #e0e7ff;
  color: #4f46e5;
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.project-content h3 {
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
  color: #1f2937;
}

.project-content p {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.project-tech {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.tech-tag {
  padding: 0.25rem 0.75rem;
  background: #f3f4f6;
  color: #374151;
  border-radius: 4px;
  font-size: 0.875rem;
}

.project-links {
  display: flex;
  gap: 1rem;
}

.project-link {
  padding: 0.5rem 1rem;
  background: #667eea;
  color: white;
  text-decoration: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  transition: background 0.3s;
}

.project-link:hover {
  background: #764ba2;
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }

  .filter-tabs {
    justify-content: flex-start;
    overflow-x: auto;
    padding-bottom: 0.5rem;
  }
}
</style>
