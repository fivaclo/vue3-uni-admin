<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'workorder-list',
})
</script>

<template>
  <div class="workorder-list-container">
    <el-card>
      <template #header>
        <span>工单列表</span>
      </template>
      <p>工单列表页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.workorder-list-container {
  height: 100%;
}
</style>

