<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Fold, Expand, Refresh, FullScreen, Minus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { useTagsStore } from '../../stores/tags'
import { useLayoutStore } from '../../stores/layout'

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
    tagsStore.addTag(route.path, route.meta.title as string, route.path !== '/perception/monitor')
  }
})

// 监听路由变化，自动添加标签
watch(
  () => route.path,
  (newPath) => {
    if (route.meta?.title) {
      tagsStore.addTag(newPath, route.meta.title as string, newPath !== '/perception/monitor')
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

// 刷新页面
const handleRefresh = () => {
  window.location.reload()
}

// 全屏
const handleFullscreen = () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen()
  } else {
    document.exitFullscreen()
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
        <el-button :icon="Refresh" text circle @click="handleRefresh" />
        <el-button :icon="Minus" text circle />
        <el-button :icon="FullScreen" text circle @click="handleFullscreen" />
      </div>
    </div>

    <!-- 第二行：标签页 -->
    <div class="header-tags">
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
  gap: 8px;
  flex-wrap: wrap;

  .tag-item {
    cursor: pointer;
    transition: all 0.3s;

    &:hover {
      opacity: 0.8;
    }
  }
}
</style>
