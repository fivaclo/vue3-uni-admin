<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'video-playback',
})
</script>

<template>
  <div class="video-playback-container">
    <el-card>
      <template #header>
        <span>录像回放</span>
      </template>
      <p>录像回放页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.video-playback-container {
  height: 100%;
}
</style>

