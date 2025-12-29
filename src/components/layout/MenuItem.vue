<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export interface MenuItem {
  path: string
  name: string
  icon?: any
  children?: MenuItem[]
}

const props = defineProps<{
  item: MenuItem
  collapse: boolean
  level?: number
}>()

const route = useRoute()
const router = useRouter()

const hasChildren = computed(() => {
  return props.item.children && props.item.children.length > 0
})

const handleClick = () => {
  if (!hasChildren.value && props.item.path) {
    router.push(props.item.path)
  }
}
</script>

<template>
  <!-- 有子菜单 -->
  <el-sub-menu v-if="hasChildren" :index="item.path">
    <template #title>
      <el-icon v-if="item.icon">
        <component :is="item.icon" />
      </el-icon>
      <span>{{ item.name }}</span>
    </template>
    <!-- 递归渲染子菜单 -->
    <MenuItem
      v-for="child in item.children"
      :key="child.path"
      :item="child"
      :collapse="collapse"
      :level="(level || 0) + 1"
    />
  </el-sub-menu>

  <!-- 无子菜单 -->
  <el-menu-item v-else :index="item.path" @click="handleClick">
    <el-icon v-if="item.icon">
      <component :is="item.icon" />
    </el-icon>
    <span>{{ item.name }}</span>
  </el-menu-item>
</template>

<style scoped lang="scss">
// 递归菜单项样式已在父组件中统一处理
</style>
