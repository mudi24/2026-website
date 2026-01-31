<template>
  <div class="home">
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">你好，我是 <span class="highlight">张三</span></h1>
        <p class="hero-subtitle">前端开发工程师 | UI/UX 爱好者 | 开源贡献者</p>
        <p class="hero-description">
          专注于创建优雅、高效的 Web 应用，热衷于探索新技术
        </p>
        <div class="hero-buttons">
          <router-link to="/portfolio" class="btn btn-primary">查看作品</router-link>
          <router-link to="/about" class="btn btn-secondary">了解更多</router-link>
        </div>
      </div>
    </section>

    <section class="section highlights">
      <div class="container">
        <h2 class="section-title">核心优势</h2>
        <div class="highlights-grid">
          <div v-for="item in highlights" :key="item.title" class="highlight-card">
            <div class="highlight-icon">{{ item.icon }}</div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section featured-work">
      <div class="container">
        <h2 class="section-title">精选作品</h2>
        <div class="work-grid">
          <div v-for="work in featuredWorks" :key="work.id" class="work-card">
            <div class="work-image" :style="{ background: work.color }">
              <span class="work-icon">{{ work.icon }}</span>
            </div>
            <div class="work-info">
              <h3>{{ work.title }}</h3>
              <p>{{ work.description }}</p>
              <div class="work-tags">
                <span v-for="tag in work.tags" :key="tag" class="tag">{{ tag }}</span>
              </div>
            </div>
          </div>
        </div>
        <div class="text-center">
          <router-link to="/portfolio" class="btn btn-outline">查看全部作品</router-link>
        </div>
      </div>
    </section>

    <section class="section recent-posts">
      <div class="container">
        <h2 class="section-title">最新博客</h2>
        <div class="posts-grid">
          <div v-for="post in recentPosts" :key="post.id" class="post-card">
            <div class="post-date">{{ post.date }}</div>
            <h3>{{ post.title }}</h3>
            <p>{{ post.excerpt }}</p>
            <a href="#" class="read-more">阅读更多 →</a>
          </div>
        </div>
        <div class="text-center">
          <router-link to="/blog" class="btn btn-outline">查看全部文章</router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const highlights = ref([
  {
    icon: '💻',
    title: '前端开发',
    description: '精通 Vue、React 等现代前端框架，构建高性能 Web 应用'
  },
  {
    icon: '🎨',
    title: 'UI/UX 设计',
    description: '注重用户体验，打造美观且易用的界面设计'
  },
  {
    icon: '⚡',
    title: '性能优化',
    description: '深入理解性能优化技巧，提升应用加载速度和响应性'
  },
  {
    icon: '🔧',
    title: '工程化',
    description: '熟悉前端工程化工具链，提高开发效率和代码质量'
  }
])

const featuredWorks = ref([
  {
    id: 1,
    title: '电商平台',
    description: '基于 Vue3 的现代化电商平台，支持商品浏览、购物车、订单管理等功能',
    icon: '🛒',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    tags: ['Vue3', 'Pinia', 'Element Plus']
  },
  {
    id: 2,
    title: '任务管理系统',
    description: '团队协作工具，支持任务分配、进度跟踪、实时通知',
    icon: '✅',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    tags: ['React', 'TypeScript', 'Ant Design']
  },
  {
    id: 3,
    title: '数据可视化平台',
    description: '企业级数据分析平台，提供丰富的图表和报表功能',
    icon: '📊',
    color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    tags: ['Vue3', 'ECharts', 'D3.js']
  }
])

const recentPosts = ref([
  {
    id: 1,
    title: 'Vue 3 组合式 API 最佳实践',
    excerpt: '深入探讨 Vue 3 Composition API 的使用技巧和最佳实践，帮助你写出更优雅的代码...',
    date: '2026-01-28'
  },
  {
    id: 2,
    title: '前端性能优化实战指南',
    excerpt: '从资源加载、渲染优化、代码分割等多个维度，全面提升 Web 应用性能...',
    date: '2026-01-25'
  },
  {
    id: 3,
    title: 'TypeScript 进阶技巧',
    excerpt: '掌握 TypeScript 高级类型、泛型、装饰器等特性，提升代码类型安全性...',
    date: '2026-01-20'
  }
])
</script>

<style scoped>
.hero {
  min-height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-align: center;
  padding: 4rem 2rem;
}

.hero-content {
  max-width: 800px;
}

.hero-title {
  font-size: 3.5rem;
  margin-bottom: 1rem;
  animation: fadeInUp 0.8s ease-out;
}

.highlight {
  color: #fbbf24;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 1rem;
  opacity: 0.95;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.hero-description {
  font-size: 1.2rem;
  margin-bottom: 2rem;
  opacity: 0.9;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

.btn {
  padding: 1rem 2rem;
  font-size: 1.1rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
  display: inline-block;
}

.btn-primary {
  background: white;
  color: #667eea;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: white;
  color: #667eea;
}

.btn-outline {
  background: transparent;
  color: #667eea;
  border: 2px solid #667eea;
}

.btn-outline:hover {
  background: #667eea;
  color: white;
}

.section {
  padding: 5rem 2rem;
}

.section:nth-child(even) {
  background: #f9fafb;
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.highlight-card {
  text-align: center;
  padding: 2rem;
}

.highlight-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.highlight-card h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.highlight-card p {
  color: #6b7280;
  line-height: 1.6;
}

.work-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.work-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.work-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.work-image {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.work-icon {
  font-size: 4rem;
}

.work-info {
  padding: 1.5rem;
}

.work-info h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.work-info p {
  color: #6b7280;
  margin-bottom: 1rem;
  line-height: 1.6;
}

.work-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  padding: 0.25rem 0.75rem;
  background: #e0e7ff;
  color: #4f46e5;
  border-radius: 20px;
  font-size: 0.875rem;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.post-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.post-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
}

.post-date {
  color: #667eea;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.post-card h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.post-card p {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.read-more {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.read-more:hover {
  color: #764ba2;
}

.text-center {
  text-align: center;
  margin-top: 2rem;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.2rem;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }

  .btn {
    width: 100%;
    max-width: 300px;
  }
}
</style>
