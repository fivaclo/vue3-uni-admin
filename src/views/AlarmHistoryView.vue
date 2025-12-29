<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'alarm-history',
})
</script>

<template>
  <div class="alarm-history-container">
    <el-card>
      <template #header>
        <span>历史告警</span>
      </template>
      <p>历史告警页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.alarm-history-container {
  height: 100%;
}
</style>

