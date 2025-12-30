<script setup lang="ts">
import { HOME_PAGE } from '@/router';

// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: HOME_PAGE.name,
})
</script>

<template>
  <div class="home-container">
    首页
  </div>
</template>

<style scoped lang="scss">
.home-container {
  height: 100%;
}
</style>

