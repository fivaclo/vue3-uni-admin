<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'situation',
})
</script>

<template>
  <div class="situation-container">
    <el-card>
      <template #header>
        <span>态势总览</span>
      </template>
      <p>态势总览页面内容</p>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.situation-container {
  height: 100%;
}
</style>

