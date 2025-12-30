<!-- 404 页面 -->
<script setup lang="ts">
// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'not-found',
})
</script>

<template>
  <div class="not-found-container">
    <el-empty>
      <template #description>
        页面不存在~
      </template>
    </el-empty>
    <div class="btns">
      <el-button type="primary" @click="$router.push('/')">回到首页</el-button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.not-found-container {
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.btns {
  margin-left: 100px;
}
</style>
