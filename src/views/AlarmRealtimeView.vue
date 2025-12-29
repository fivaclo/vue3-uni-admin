<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'alarm-realtime',
})
</script>

<template>
  <div class="alarm-realtime-container">
    <el-card>
      <template #header>
        <span>实时告警</span>
      </template>
      <p>实时告警页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.alarm-realtime-container {
  height: 100%;
}
</style>

