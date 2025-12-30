import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useLayoutStore = defineStore('layout', () => {
  // 菜单是否折叠
  const isCollapse = ref(false)

  // 刷新内容的 key，用于强制重新渲染 RouterView
  const refreshKey = ref(0)

  // 切换菜单折叠状态
  const toggleCollapse = () => {
    isCollapse.value = !isCollapse.value
  }

  // 设置菜单折叠状态
  const setCollapse = (collapse: boolean) => {
    isCollapse.value = collapse
  }

  // 刷新内容区域（通过改变 key 来强制重新渲染）
  const refreshContent = () => {
    refreshKey.value += 1
  }

  return {
    isCollapse,
    refreshKey,
    toggleCollapse,
    setCollapse,
    refreshContent,
  }
}, {
  persist: {
    key: 'layout-store',
    storage: sessionStorage,
    paths: ['isCollapse'], // 只持久化 isCollapse，不持久化 refreshKey
  },
})

