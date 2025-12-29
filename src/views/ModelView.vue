<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'model',
})
</script>

<template>
  <div class="model-container">
    <el-card>
      <template #header>
        <span>模型工厂</span>
      </template>
      <p>模型工厂页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.model-container {
  height: 100%;
}
</style>

