<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Fold, Expand, Refresh, FullScreen, Minus, ArrowDown, MoreFilled } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useTagsStore } from '../../stores/tags'
import { useLayoutStore } from '../../stores/layout'
import { HOME_PAGE } from '@/router'

const route = useRoute()
const router = useRouter()
const tagsStore = useTagsStore()
const layoutStore = useLayoutStore()

// 初始化标签
onMounted(() => {
  // 如果 store 中没有标签，初始化默认标签
  tagsStore.initDefaultTags()

  // 如果当前路由有标题，也添加
  if (route.meta?.title) {
    tagsStore.addTag(route.path, route.meta.title as string, route.path !== HOME_PAGE.fullPath)
  }
})

// 监听路由变化，自动添加标签
watch(
  () => route.path,
  (newPath) => {
    if (route.meta?.title) {
      tagsStore.addTag(newPath, route.meta.title as string, newPath !== HOME_PAGE.fullPath)
    }
  },
  { immediate: true },
)

// 面包屑数据
const breadcrumbs = computed(() => {
  const matched = route.matched.filter((item) => item.meta?.title)
  return matched.map((item) => ({
    path: item.path,
    title: item.meta?.title as string,
  }))
})

// 切换折叠
const toggleCollapse = () => {
  layoutStore.toggleCollapse()
}

// 关闭标签
const handleCloseTag = (tag: { path: string; name: string; closable: boolean }) => {
  if (!tag.closable) {
    ElMessage.warning('当前页面不能关闭')
    return
  }
  tagsStore.removeTag(tag.path)
  // 如果关闭的是当前页面，跳转到最后一个标签
  if (route.path === tag.path) {
    const lastTag = tagsStore.tags[tagsStore.tags.length - 1]
    if (lastTag) {
      router.push(lastTag.path)
    } else {
      // 如果没有标签了，跳转到默认页面
      router.push('/perception/monitor')
    }
  }
}

// 点击标签
const handleTagClick = (tag: { path: string; name: string }) => {
  router.push(tag.path)
}

// 刷新当前页面（只刷新内容区域，不刷新整个页面）
const handleRefresh = () => {
  layoutStore.refreshContent()
}

// 全屏
const handleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
  } else {
    document.exitFullscreen()
  }
}

// 关闭左侧标签（关闭当前标签左侧的所有标签）
const closeLeftTags = () => {
  const currentIndex = tagsStore.tags.findIndex((tag) => tag.path === route.path)
  if (currentIndex === -1) {
    ElMessage.warning('未找到当前标签')
    return
  }

  // 关闭当前标签左侧的所有标签（不包括当前标签）
  const tagsToRemove: string[] = []
  for (let i = 0; i < currentIndex; i++) {
    const tag = tagsStore.tags[i]
    if (tag && tag.closable) {
      tagsToRemove.push(tag.path)
    }
  }

  tagsToRemove.forEach((path) => {
    tagsStore.removeTag(path)
  })

  if (tagsToRemove.length > 0) {
    ElMessage.success(`已关闭 ${tagsToRemove.length} 个标签`)
  } else {
    ElMessage.info('左侧没有可关闭的标签')
  }
}

// 关闭右侧标签（关闭当前标签右侧的所有标签）
const closeRightTags = () => {
  const currentIndex = tagsStore.tags.findIndex((tag) => tag.path === route.path)
  if (currentIndex === -1) {
    ElMessage.warning('未找到当前标签')
    return
  }

  // 关闭当前标签右侧的所有标签（不包括当前标签）
  const tagsToRemove: string[] = []
  for (let i = currentIndex + 1; i < tagsStore.tags.length; i++) {
    const tag = tagsStore.tags[i]
    if (tag && tag.closable) {
      tagsToRemove.push(tag.path)
    }
  }

  tagsToRemove.forEach((path) => {
    tagsStore.removeTag(path)
  })

  if (tagsToRemove.length > 0) {
    ElMessage.success(`已关闭 ${tagsToRemove.length} 个标签`)
  } else {
    ElMessage.info('右侧没有可关闭的标签')
  }
}

// 关闭其他标签（关闭除当前标签外的所有标签）
const closeOtherTags = () => {
  const currentTag = tagsStore.tags.find((tag) => tag.path === route.path)
  if (!currentTag) {
    ElMessage.warning('未找到当前标签')
    return
  }

  // 关闭除当前标签外的所有标签
  const tagsToRemove: string[] = []
  tagsStore.tags.forEach((tag) => {
    if (tag.path !== route.path && tag.closable) {
      tagsToRemove.push(tag.path)
    }
  })

  tagsToRemove.forEach((path) => {
    tagsStore.removeTag(path)
  })

  if (tagsToRemove.length > 0) {
    ElMessage.success(`已关闭 ${tagsToRemove.length} 个标签`)
  } else {
    ElMessage.info('没有其他可关闭的标签')
  }
}

// 关闭所有标签（关闭所有后，默认加载首页）
const closeAllTags = () => {
  // 关闭所有可关闭的标签
  const tagsToRemove: string[] = []
  tagsStore.tags.forEach((tag) => {
    if (tag.closable) {
      tagsToRemove.push(tag.path)
    }
  })

  tagsToRemove.forEach((path) => {
    tagsStore.removeTag(path)
  })

  // 清空所有标签后，重新初始化默认标签
  tagsStore.clearTags()
  tagsStore.initDefaultTags()

  // 跳转到首页（会重定向到 /perception/monitor）
  router.push('/').then(() => {
    if (tagsToRemove.length > 0) {
      ElMessage.success(`已关闭所有标签，已跳转到首页`)
    } else {
      ElMessage.info('没有可关闭的标签')
    }
  })
}

// 处理下拉菜单选项点击
const handleDropdownCommand = (command: string) => {
  switch (command) {
    case 'closeLeft':
      closeLeftTags()
      break
    case 'closeRight':
      closeRightTags()
      break
    case 'closeOther':
      closeOtherTags()
      break
    case 'closeAll':
      closeAllTags()
      break
  }
}
</script>

<template>
  <div class="header-container">
    <!-- 第一行：折叠按钮、面包屑、用户信息 -->
    <div class="header-top">
      <div class="header-left">
        <!-- 折叠按钮 -->
        <el-button
          :icon="layoutStore.isCollapse ? Expand : Fold"
          text
          class="collapse-btn"
          @click="toggleCollapse"
        />

        <!-- 面包屑 -->
        <el-breadcrumb separator="/" class="breadcrumb">
          <el-breadcrumb-item v-for="(item, index) in breadcrumbs" :key="item.path">
            <!-- :to="index < breadcrumbs.length - 1 ? item.path : undefined" -->
            {{ item.title }}
          </el-breadcrumb-item>
        </el-breadcrumb>
      </div>

      <div class="header-right">
        <span class="user-name">管理员</span>
        <el-button :icon="Refresh"  circle @click="handleRefresh" />
        <el-button :icon="Minus"  circle />
        <el-button :icon="FullScreen"  circle @click="handleFullscreen" />
      </div>
    </div>

    <!-- 第二行：标签页 -->
    <div class="header-tags">
      <!-- 左侧：标签列表 -->
      <div class="tags-left">
        <el-tag
          v-for="tag in tagsStore.tags"
          :key="tag.path"
          :closable="tag.closable"
          :effect="route.path === tag.path ? 'dark' : 'plain'"
          :type="route.path === tag.path ? 'primary' : 'info'"
          class="tag-item"
          @click="handleTagClick(tag)"
          @close="handleCloseTag(tag)"
        >
          {{ tag.name }}
        </el-tag>
      </div>

      <!-- 右侧：操作按钮 -->
      <div class="tags-right">
        <!-- 下拉菜单 -->
        <el-dropdown trigger="click" @command="handleDropdownCommand">
          <el-button :icon="ArrowDown" text circle class="tags-action-btn" />
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="closeLeft">关闭左侧标签</el-dropdown-item>
              <el-dropdown-item command="closeRight">关闭右侧标签</el-dropdown-item>
              <el-dropdown-item command="closeOther">关闭其他标签</el-dropdown-item>
              <el-dropdown-item command="closeAll" divided>关闭所有标签</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>

        <!-- 刷新按钮 -->
        <el-button :icon="Refresh" text circle class="tags-action-btn" @click="handleRefresh" />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.header-container {
  padding: 12px 16px;
}

.header-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.collapse-btn {
  font-size: 18px;
  padding: 4px 8px;
}

.breadcrumb {
  font-size: 14px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;

  .user-name {
    margin-right: 8px;
    color: #606266;
    font-size: 14px;
  }
}

.header-tags {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  min-height: 32px;
}

.tags-left {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  overflow: hidden;
  min-width: 0; // 允许 flex 子元素收缩

  .tag-item {
    cursor: pointer;
    transition: all 0.3s;
    flex-shrink: 0;
    user-select: none;

    &:hover {
      opacity: 0.8;
    }
  }
}

.tags-right {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  padding-left: 8px;
  border-left: 1px solid #e4e7ed;

  .tags-action-btn {
    font-size: 16px;
    padding: 4px;
    color: #606266;

    &:hover {
      color: #409eff;
    }
  }
}
</style>
