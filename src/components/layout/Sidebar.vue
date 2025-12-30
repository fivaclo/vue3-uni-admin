<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
// @ts-ignore - Vue SFC component
import MenuItem from './MenuItem.vue'
import { generateMenuFromRoutes, type MenuItemType } from '../../utils/menu'
import { routes } from '../../router'

const props = defineProps<{
  collapse: boolean
}>()

const route = useRoute()

const TITLE = 'vue3-uni'
const logoTitle = ref(TITLE)

watch(() => props.collapse, (_collapse) => {
  if (_collapse) {
    logoTitle.value = ''
  }
  else {
    setTimeout(() => {
      logoTitle.value = TITLE
    }, 300);
  }
})

// 从路由配置自动生成菜单数据
const menuItems = computed(() => {
  // 获取 Layout 组件的子路由
  const layoutRoute = routes.find((r) => r.path === '/')
  if (layoutRoute && layoutRoute.children) {
    return generateMenuFromRoutes(layoutRoute.children)
  }
  return []
})

// 计算当前激活的菜单项路径（用于 el-menu 的 default-active）
const defaultActive = computed(() => {
  // 递归查找匹配的路由路径，返回最深层匹配的路径
  const findActivePath = (items: MenuItemType[]): string | null => {
    for (const item of items) {
      // 精确匹配当前路由
      if (route.path === item.path) {
        return item.path
      }
      // 如果有子菜单，递归查找
      if (item.children) {
        const childPath = findActivePath(item.children)
        if (childPath) {
          // 返回子菜单的路径，而不是父级路径
          // Element Plus 的 el-menu 会自动展开包含激活子菜单的父菜单
          return childPath
        }
      }
    }
    return null
  }
  // 返回匹配的路径，如果没有匹配则使用当前路由路径
  return findActivePath(menuItems.value) || route.path
})
</script>

<template>
  <div class="sidebar-container">
    <!-- 系统标题 -->
    <div class="sidebar-header">
      <img src="../../assets/logo.svg" alt="logo" class="system-title-collapse">
      <h1 v-if="!collapse" class="system-title">{{ logoTitle }}</h1>
      <!-- <h1 v-else class="system-title-collapse">智</h1> -->
    </div>

    <!-- 菜单 -->
    <el-menu
      :default-active="defaultActive"
      :collapse="collapse"
      :collapse-transition="false"
      background-color="#1f2937"
      text-color="#ffffff"
      active-text-color="#409eff"
      class="sidebar-menu"
      :unique-opened="true"
    >
      <!-- 使用递归组件渲染菜单 -->
      <MenuItem
        v-for="item in menuItems"
        :key="item.path"
        :item="item"
        :collapse="collapse"
        :level="0"
      />
    </el-menu>
  </div>
</template>

<style scoped lang="scss">
.sidebar-container {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  background-color: #111827;
  border-bottom: 1px solid #374151;
  padding-left: 20px;

  .system-title {
    color: #ffffff;
    font-size: 20px;
    font-weight: bold;
    margin: 0;
    margin-left: 10px;
  }

  .system-title-collapse {
    width: 30px;
    height: 30px;
    margin: 0;
  }
}

.sidebar-menu {
  flex: 1;
  border-right: none;

  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    height: 50px;
    line-height: 50px;
  }

  :deep(.el-menu-item:hover),
  :deep(.el-sub-menu__title:hover) {
    background-color: #374151 !important;
  }

  :deep(.el-menu-item.is-active) {
    background-color: #1e40af !important;
  }
}
</style>
