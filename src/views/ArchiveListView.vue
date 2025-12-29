<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'archive-list',
})
</script>

<template>
  <div class="archive-list-container">
    <el-card>
      <template #header>
        <span>归档列表</span>
      </template>
      <p>归档列表页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.archive-list-container {
  height: 100%;
}
</style>

