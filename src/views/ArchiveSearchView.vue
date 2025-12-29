<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'archive-search',
})
</script>

<template>
  <div class="archive-search-container">
    <el-card>
      <template #header>
        <span>归档检索</span>
      </template>
      <p>归档检索页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.archive-search-container {
  height: 100%;
}
</style>

