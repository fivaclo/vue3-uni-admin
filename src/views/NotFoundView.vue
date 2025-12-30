<!-- 404 页面 -->
<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'not-found',
})
</script>

<template>
  <div class="not-found-container">
    <el-card>
      <template #header>
        <span>页面不存在~</span>
      </template>
      <p>11</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.not-found-container {
  height: 100%;
}
</style>
