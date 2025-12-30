<script setup lang="ts">
import { computed } from 'vue'
// @ts-ignore - Vue SFC component
import Sidebar from './Sidebar.vue'
// @ts-ignore - Vue SFC component
import Header from './Header.vue'
import { routes } from '../../router'
import { useLayoutStore } from '../../stores/layout'

const layoutStore = useLayoutStore()

// 从路由配置中提取所有设置了 keepAlive 的组件名称
const cachedViews = computed(() => {
  const views: string[] = []

  // 递归查找所有设置了 keepAlive 的路由
  const findCachedRoutes = (routeList: any[]) => {
    routeList.forEach((routeItem) => {
      // 如果当前路由设置了 keepAlive 且有 name，添加到缓存列表
      if (routeItem.meta?.keepAlive && routeItem.name) {
        views.push(routeItem.name as string)
      }

      // 递归处理子路由
      if (routeItem.children && routeItem.children.length > 0) {
        findCachedRoutes(routeItem.children)
      }
    })
  }

  // 从路由配置中查找（找到 Layout 的子路由）
  const layoutRoute = routes.find((r) => r.path === '/')
  if (layoutRoute && layoutRoute.children) {
    findCachedRoutes(layoutRoute.children)
  }

  return views
})
</script>

<template>
  <el-container class="layout-container">
    <!-- 左侧菜单 -->
    <el-aside :width="layoutStore.isCollapse ? '64px' : '200px'" class="layout-aside">
      <Sidebar :collapse="layoutStore.isCollapse" />
    </el-aside>

    <!-- 右侧内容区 -->
    <el-container class="layout-main">
      <!-- 顶部栏 -->
      <el-header class="layout-header">
        <Header />
      </el-header>

      <!-- 内容区 -->
      <el-main class="layout-content">
        <RouterView v-slot="{ Component, route: routeItem }">
          <KeepAlive :include="cachedViews">
            <component :is="Component" :key="`${routeItem.path}-${layoutStore.refreshKey}`" />
          </KeepAlive>
        </RouterView>
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped lang="scss">
.layout-container {
  height: 100vh;
  overflow: hidden;
}

.layout-aside {
  background-color: #1f2937;
  transition: width 0.3s;
  overflow: hidden;
}

.layout-main {
  display: flex;
  flex-direction: column;
  background-color: #f5f7fa;
}

.layout-header {
  height: auto !important;
  padding: 0;
  background-color: #ffffff;
  border-bottom: 1px solid #e4e7ed;
}

.layout-content {
  padding: 16px;
  background-color: #f5f7fa;
  overflow-y: auto;
}
</style>
