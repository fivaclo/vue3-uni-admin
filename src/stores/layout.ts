import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useLayoutStore = defineStore('layout', () => {
  // 菜单是否折叠
  const isCollapse = ref(false)

  // 切换菜单折叠状态
  const toggleCollapse = () => {
    isCollapse.value = !isCollapse.value
  }

  // 设置菜单折叠状态
  const setCollapse = (collapse: boolean) => {
    isCollapse.value = collapse
  }

  return {
    isCollapse,
    toggleCollapse,
    setCollapse,
  }
}, {
  persist: {
    key: 'layout-store',
    storage: sessionStorage,
  },
})

