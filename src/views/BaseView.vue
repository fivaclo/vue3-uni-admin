<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'base',
})
</script>

<template>
  <div class="base-container">
    <el-card>
      <template #header>
        <span>数字基座</span>
      </template>
      <p>数字基座页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.base-container {
  height: 100%;
}
</style>

