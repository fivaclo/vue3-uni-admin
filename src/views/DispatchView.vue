<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'dispatch',
})
</script>

<template>
  <div class="dispatch-container">
    <el-card>
      <template #header>
        <span>指挥调度</span>
      </template>
      <p>指挥调度页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.dispatch-container {
  height: 100%;
}
</style>

