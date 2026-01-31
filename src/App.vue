<template>
  <div class="app">
    <header class="header">
      <nav class="nav">
        <router-link to="/" class="logo">我的个人网站</router-link>
        <ul class="nav-links">
          <li><router-link to="/">首页</router-link></li>
          <li><router-link to="/portfolio">作品集</router-link></li>
          <li><router-link to="/blog">博客</router-link></li>
          <li><router-link to="/about">关于我</router-link></li>
        </ul>
      </nav>
    </header>

    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="footer">
      <p>&copy; 2026 我的个人网站. All rights reserved.</p>
    </footer>
  </div>
</template>

<style>
.main-content {
  margin-top: 80px;
  min-height: calc(100vh - 160px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
