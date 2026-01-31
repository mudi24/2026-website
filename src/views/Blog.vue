<template>
  <div class="blog">
    <section class="page-header">
      <div class="container">
        <h1>博客</h1>
        <p>分享技术心得、学习笔记和开发经验</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="blog-layout">
          <div class="blog-main">
            <div class="blog-posts">
              <article v-for="post in posts" :key="post.id" class="post-item">
                <div class="post-header">
                  <div class="post-meta">
                    <span class="post-date">📅 {{ post.date }}</span>
                    <span class="post-category">{{ post.category }}</span>
                  </div>
                  <h2>{{ post.title }}</h2>
                </div>
                <p class="post-excerpt">{{ post.excerpt }}</p>
                <div class="post-tags">
                  <span v-for="tag in post.tags" :key="tag" class="tag">
                    #{{ tag }}
                  </span>
                </div>
                <div class="post-footer">
                  <div class="post-stats">
                    <span>👁️ {{ post.views }} 阅读</span>
                    <span>💬 {{ post.comments }} 评论</span>
                  </div>
                  <a href="#" class="read-more-btn">阅读全文 →</a>
                </div>
              </article>
            </div>

            <div class="pagination">
              <button class="page-btn" disabled>上一页</button>
              <span class="page-numbers">
                <button class="page-num active">1</button>
                <button class="page-num">2</button>
                <button class="page-num">3</button>
              </span>
              <button class="page-btn">下一页</button>
            </div>
          </div>

          <aside class="blog-sidebar">
            <div class="sidebar-widget">
              <h3>搜索</h3>
              <div class="search-box">
                <input type="text" placeholder="搜索文章..." />
                <button>🔍</button>
              </div>
            </div>

            <div class="sidebar-widget">
              <h3>分类</h3>
              <ul class="category-list">
                <li v-for="cat in categories" :key="cat.name">
                  <a href="#">{{ cat.name }} <span>({{ cat.count }})</span></a>
                </li>
              </ul>
            </div>

            <div class="sidebar-widget">
              <h3>热门标签</h3>
              <div class="tag-cloud">
                <a v-for="tag in popularTags" :key="tag" href="#" class="cloud-tag">
                  {{ tag }}
                </a>
              </div>
            </div>

            <div class="sidebar-widget">
              <h3>最新文章</h3>
              <ul class="recent-posts">
                <li v-for="post in recentPosts" :key="post.id">
                  <a href="#">{{ post.title }}</a>
                  <span class="mini-date">{{ post.date }}</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const posts = ref([
  {
    id: 1,
    title: 'Vue 3 组合式 API 最佳实践',
    excerpt: '深入探讨 Vue 3 Composition API 的使用技巧和最佳实践。从基础的 setup 函数到高级的组合式函数封装，帮助你写出更优雅、可维护的代码。本文将通过实际案例展示如何合理组织代码结构，提高代码复用性...',
    date: '2026-01-28',
    category: '前端开发',
    tags: ['Vue3', 'JavaScript', '最佳实践'],
    views: 1234,
    comments: 23
  },
  {
    id: 2,
    title: '前端性能优化实战指南',
    excerpt: '从资源加载、渲染优化、代码分割等多个维度，全面提升 Web 应用性能。本文将介绍如何使用 Lighthouse 进行性能分析，如何优化首屏加载时间，以及如何实现懒加载和预加载策略。通过实际案例展示性能优化的效果...',
    date: '2026-01-25',
    category: '性能优化',
    tags: ['性能', 'Web', '优化'],
    views: 2156,
    comments: 45
  },
  {
    id: 3,
    title: 'TypeScript 进阶技巧',
    excerpt: '掌握 TypeScript 高级类型、泛型、装饰器等特性，提升代码类型安全性。本文将深入讲解条件类型、映射类型、工具类型的使用场景，以及如何编写类型安全的工具函数。通过实际项目案例展示 TypeScript 的强大之处...',
    date: '2026-01-20',
    category: '前端开发',
    tags: ['TypeScript', '类型系统', '进阶'],
    views: 1876,
    comments: 34
  },
  {
    id: 4,
    title: '深入理解 React Hooks',
    excerpt: 'React Hooks 彻底改变了我们编写 React 组件的方式。本文将深入探讨 useState、useEffect、useContext 等常用 Hooks 的原理和使用技巧，以及如何自定义 Hooks 来封装复杂的业务逻辑。通过实际案例帮助你更好地理解和使用 Hooks...',
    date: '2026-01-15',
    category: '前端开发',
    tags: ['React', 'Hooks', 'JavaScript'],
    views: 1543,
    comments: 28
  },
  {
    id: 5,
    title: '现代 CSS 布局技术',
    excerpt: '探索 Flexbox、Grid、Container Queries 等现代 CSS 布局技术。本文将通过实际案例展示如何使用这些技术创建响应式、灵活的页面布局。从基础概念到高级应用，帮助你掌握现代 CSS 布局的精髓...',
    date: '2026-01-10',
    category: 'CSS',
    tags: ['CSS', '布局', '响应式'],
    views: 1298,
    comments: 19
  }
])

const categories = ref([
  { name: '前端开发', count: 28 },
  { name: '性能优化', count: 12 },
  { name: 'CSS', count: 15 },
  { name: '工程化', count: 8 },
  { name: '算法', count: 6 }
])

const popularTags = ref([
  'Vue3', 'React', 'TypeScript', 'JavaScript', 'CSS', 
  'Webpack', 'Vite', '性能优化', '最佳实践', 'Node.js'
])

const recentPosts = ref([
  { id: 1, title: 'Vue 3 组合式 API 最佳实践', date: '01-28' },
  { id: 2, title: '前端性能优化实战指南', date: '01-25' },
  { id: 3, title: 'TypeScript 进阶技巧', date: '01-20' },
  { id: 4, title: '深入理解 React Hooks', date: '01-15' }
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
  padding: 4rem 2rem;
  background: #f9fafb;
}

.blog-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 3rem;
  max-width: 1200px;
  margin: 0 auto;
}

.blog-posts {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.post-item {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}

.post-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
}

.post-header {
  margin-bottom: 1rem;
}

.post-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 0.75rem;
  font-size: 0.875rem;
}

.post-date {
  color: #6b7280;
}

.post-category {
  padding: 0.25rem 0.75rem;
  background: #e0e7ff;
  color: #4f46e5;
  border-radius: 20px;
  font-weight: 600;
}

.post-header h2 {
  font-size: 1.75rem;
  color: #1f2937;
  margin-bottom: 0.5rem;
  cursor: pointer;
  transition: color 0.3s;
}

.post-header h2:hover {
  color: #667eea;
}

.post-excerpt {
  color: #6b7280;
  line-height: 1.8;
  margin-bottom: 1rem;
}

.post-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.tag {
  padding: 0.25rem 0.75rem;
  background: #f3f4f6;
  color: #374151;
  border-radius: 4px;
  font-size: 0.875rem;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

.post-stats {
  display: flex;
  gap: 1.5rem;
  font-size: 0.875rem;
  color: #6b7280;
}

.read-more-btn {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s;
}

.read-more-btn:hover {
  color: #764ba2;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  margin-top: 3rem;
}

.page-btn {
  padding: 0.5rem 1rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.page-btn:hover:not(:disabled) {
  border-color: #667eea;
  color: #667eea;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-numbers {
  display: flex;
  gap: 0.5rem;
}

.page-num {
  width: 40px;
  height: 40px;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.page-num:hover {
  border-color: #667eea;
  color: #667eea;
}

.page-num.active {
  background: #667eea;
  border-color: #667eea;
  color: white;
}

.blog-sidebar {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.sidebar-widget {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.sidebar-widget h3 {
  font-size: 1.25rem;
  margin-bottom: 1rem;
  color: #1f2937;
}

.search-box {
  display: flex;
  gap: 0.5rem;
}

.search-box input {
  flex: 1;
  padding: 0.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 0.875rem;
}

.search-box button {
  padding: 0.5rem 1rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;
}

.search-box button:hover {
  background: #764ba2;
}

.category-list {
  list-style: none;
}

.category-list li {
  margin-bottom: 0.75rem;
}

.category-list a {
  color: #374151;
  text-decoration: none;
  display: flex;
  justify-content: space-between;
  transition: color 0.3s;
}

.category-list a:hover {
  color: #667eea;
}

.category-list span {
  color: #9ca3af;
  font-size: 0.875rem;
}

.tag-cloud {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.cloud-tag {
  padding: 0.5rem 1rem;
  background: #f3f4f6;
  color: #374151;
  text-decoration: none;
  border-radius: 20px;
  font-size: 0.875rem;
  transition: all 0.3s;
}

.cloud-tag:hover {
  background: #667eea;
  color: white;
}

.recent-posts {
  list-style: none;
}

.recent-posts li {
  margin-bottom: 1rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.recent-posts li:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

.recent-posts a {
  color: #374151;
  text-decoration: none;
  display: block;
  margin-bottom: 0.25rem;
  transition: color 0.3s;
}

.recent-posts a:hover {
  color: #667eea;
}

.mini-date {
  font-size: 0.75rem;
  color: #9ca3af;
}

@media (max-width: 968px) {
  .blog-layout {
    grid-template-columns: 1fr;
  }

  .blog-sidebar {
    order: -1;
  }
}

@media (max-width: 768px) {
  .page-header h1 {
    font-size: 2rem;
  }

  .post-header h2 {
    font-size: 1.5rem;
  }

  .post-footer {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
}
</style>
