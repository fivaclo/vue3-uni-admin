<script setup lang="ts">
import { Monitor } from '@element-plus/icons-vue'

// 定义组件名称，必须与路由的 name 匹配，keepAlive 才能生效
defineOptions({
  name: 'monitor',
})

const num = ref(1)
</script>

<template>
  <div class="monitor-container">
    <h1>{{ num }}</h1>
    <button @click="num++">+</button>
    <div class="placeholder-content">
      <div class="placeholder-icon">
        <el-icon :size="120" color="#c0c4cc">
          <Monitor />
        </el-icon>
      </div>
      <h2 class="placeholder-title">产品小哥正在努力设计中,敬请期待~</h2>
      <p class="placeholder-desc">
        本模块:以地图(默认)和列表形式,实时监控所有设备的高频遥测数据(电量、位置、速度、状态、日志)。
      </p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.monitor-container {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  border-radius: 8px;
}

.placeholder-content {
  text-align: center;
  padding: 40px;
}

.placeholder-icon {
  margin-bottom: 24px;
}

.placeholder-title {
  font-size: 24px;
  color: #303133;
  margin: 0 0 16px 0;
  font-weight: 500;
}

.placeholder-desc {
  font-size: 14px;
  color: #909399;
  margin: 0;
  line-height: 1.6;
}
</style>
