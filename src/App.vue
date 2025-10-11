<template>
  <div id="app" class="min-h-screen bg-white">
    <!-- 主要内容 -->
    <main>
      <Home />
    </main>
    
    <!-- 返回顶部按钮 -->
    <BackToTop />
  </div>
</template>

<script setup>
import Home from './views/Home.vue'
import BackToTop from './components/BackToTop.vue'
</script>

<style>
#app {
  font-family: 'Inter', system-ui, sans-serif;
}
</style>
