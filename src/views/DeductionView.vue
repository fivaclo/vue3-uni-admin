<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'deduction',
})
</script>

<template>
  <div class="deduction-container">
    <el-card>
      <template #header>
        <span>决策推演</span>
      </template>
      <p>决策推演页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.deduction-container {
  height: 100%;
}
</style>

