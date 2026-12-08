<script setup>
// 根组件：仅承载路由出口与全局导航
</script>

<template>
  <div class="app-shell">
    <NavBar />
    <main class="app-main">
      <router-view />
    </main>
    <footer class="app-footer">
      Java 面试题知识库 · 共 200 道经典面试题 + 2 篇附录 · 数据源自《Java经典面试题及答案》
    </footer>
  </div>
</template>
