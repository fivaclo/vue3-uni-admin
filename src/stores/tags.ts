import { ref } from 'vue'
import { defineStore } from 'pinia'
import { HOME_PAGE } from '@/router'

export interface TagItem {
  path: string
  name: string
  closable: boolean
}

export const useTagsStore = defineStore('tags', () => {
  const tags = ref<TagItem[]>([])

  // 添加标签
  const addTag = (path: string, name: string, closable: boolean) => {
    const exists = tags.value.find((tag) => tag.path === path)
    if (!exists) {
      tags.value.push({ path, name, closable })
    }
  }

  // 移除标签
  const removeTag = (path: string) => {
    const index = tags.value.findIndex((tag) => tag.path === path)
    if (index > -1) {
      tags.value.splice(index, 1)
    }
  }

  // 清空标签
  const clearTags = () => {
    tags.value = []
  }

  // 初始化默认标签
  const initDefaultTags = () => {
    if (tags.value.length === 0) {
      addTag(HOME_PAGE.fullPath, '态势总览', false)
    }
  }

  return {
    tags,
    addTag,
    removeTag,
    clearTags,
    initDefaultTags,
  }
}, {
  persist: {
    key: 'tags-store',
    storage: sessionStorage,
  },
})

