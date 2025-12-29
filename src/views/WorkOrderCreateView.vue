<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'workorder-create',
})
</script>

<template>
  <div class="workorder-create-container">
    <el-card>
      <template #header>
        <span>创建工单</span>
      </template>
      <p>创建工单页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.workorder-create-container {
  height: 100%;
}
</style>

