import type { RouteRecordRaw } from 'vue-router'
import {
  House,
  View,
  VideoCamera,
  Monitor,
  Warning,
  Edit,
  DataAnalysis,
  ShoppingCart,
  Setting,
  Grid,
  Document,
  Folder,
} from '@element-plus/icons-vue'

// 图标映射表
const iconMap: Record<string, any> = {
  House,
  View,
  VideoCamera,
  Monitor,
  Warning,
  Edit,
  DataAnalysis,
  ShoppingCart,
  Setting,
  Grid,
  Document,
  Folder,
}

export interface MenuItemType {
  path: string
  name: string
  icon?: any
  children?: MenuItemType[]
}

/**
 * 从路由配置中提取菜单数据
 * @param routes 路由配置
 * @param parentPath 父级路径，用于构建完整路径
 * @returns 菜单项数组
 */
export function generateMenuFromRoutes(
  routes: RouteRecordRaw[],
  parentPath = ''
): MenuItemType[] {
  const menuItems: MenuItemType[] = []

  for (const route of routes) {
    // 跳过没有 meta.title 的路由（这些是中间路由，不需要显示在菜单中）
    if (!route.meta?.title || route.meta?.hidenMenu) {
      // 如果有子路由，递归处理子路由
      if (route.children && route.children.length > 0) {
        const childMenus = generateMenuFromRoutes(
          route.children,
          parentPath ? `${parentPath}/${route.path}` : `/${route.path}`
        )
        // 如果子路由生成了菜单项，合并到当前菜单
        menuItems.push(...childMenus)
      }
      continue
    }

    // 构建完整路径
    const fullPath = parentPath
      ? `${parentPath}/${route.path}`
      : `/${route.path}`

    const menuItem: MenuItemType = {
      path: fullPath,
      name: route.meta.title as string,
      icon: route.meta.icon ? iconMap[route.meta.icon as string] : undefined,
    }

    // 递归处理子路由
    if (route.children && route.children.length > 0) {
      const childMenus = generateMenuFromRoutes(route.children, fullPath)
      if (childMenus.length > 0) {
        menuItem.children = childMenus
      }
    }

    menuItems.push(menuItem)
  }

  return menuItems
}

