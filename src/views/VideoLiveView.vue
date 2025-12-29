<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'video-live',
})
</script>

<template>
  <div class="video-live-container">
    <el-card>
      <template #header>
        <span>实时监控</span>
      </template>
      <p>实时监控页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.video-live-container {
  height: 100%;
}
</style>
