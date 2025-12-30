<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import {
  House,
  TrendCharts,
  Warning,
  Check,
  Clock,
  Bell,
  Plus,
  Edit,
  Delete,
  View,
  Hide
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

// 定义组件名称，必须与路由的 name 匹配
defineOptions({
  name: 'situation',
})

// 统计数据
const stats = ref([
  {
    title: '设备总数',
    value: '1,234',
    icon: House,
    color: '#409eff',
    trend: '+12%'
  },
  {
    title: '在线设备',
    value: '1,189',
    icon: TrendCharts,
    color: '#67c23a',
    trend: '+8%'
  },
  {
    title: '告警数量',
    value: '23',
    icon: Warning,
    color: '#e6a23c',
    trend: '-5%'
  },
  {
    title: '今日工单',
    value: '45',
    icon: Check,
    color: '#f56c6c',
    trend: '+15%'
  }
])

// 快捷操作
const quickActions = ref([
  {
    title: '创建工单',
    icon: Plus,
    color: '#409eff',
    action: 'createWorkOrder'
  },
  {
    title: '设备监控',
    icon: TrendCharts,
    color: '#67c23a',
    action: 'deviceMonitor'
  },
  {
    title: '告警处理',
    icon: Warning,
    color: '#e6a23c',
    action: 'alarmHandle'
  },
  {
    title: '数据分析',
    icon: House,
    color: '#f56c6c',
    action: 'dataAnalysis'
  }
])

// 新闻/消息列表
const newsList = ref([
  {
    id: 1,
    title: '系统升级通知',
    content: '系统将于本周五晚23:00-次日凌晨2:00进行升级维护...',
    type: 'system',
    isRead: false,
    time: '2025-12-30 09:00',
    priority: 'high'
  },
  {
    id: 2,
    title: '新设备接入提醒',
    content: '检测到3台新设备接入网络，请及时进行配置...',
    type: 'device',
    isRead: false,
    time: '2025-12-30 08:30',
    priority: 'normal'
  },
  {
    id: 3,
    title: '维护任务完成',
    content: '服务器A区的例行维护任务已完成，所有服务正常运行。',
    type: 'maintenance',
    isRead: true,
    time: '2025-12-29 16:45',
    priority: 'normal'
  },
  {
    id: 4,
    title: '安全告警处理提醒',
    content: '检测到异常登录行为，请检查相关安全设置。',
    type: 'security',
    isRead: true,
    time: '2025-12-29 14:20',
    priority: 'high'
  },
  {
    id: 5,
    title: '数据备份完成通知',
    content: '每日数据备份任务已完成，备份文件已存储到指定位置。',
    type: 'backup',
    isRead: true,
    time: '2025-12-29 02:00',
    priority: 'low'
  }
])

// 待办事项列表
const todoList = ref([
  {
    id: 1,
    title: '检查网络设备状态',
    description: '定期检查所有网络设备的运行状态和性能指标',
    priority: 'high',
    status: 'pending',
    deadline: '2025-12-31',
    assignee: '张三'
  },
  {
    id: 2,
    title: '更新系统补丁',
    description: '为所有服务器应用最新的安全补丁',
    priority: 'high',
    status: 'in_progress',
    deadline: '2025-12-30',
    assignee: '李四'
  },
  {
    id: 3,
    title: '整理月度报告',
    description: '整理本月的设备运行报告和维护记录',
    priority: 'normal',
    status: 'pending',
    deadline: '2025-12-31',
    assignee: '王五'
  },
  {
    id: 4,
    title: '培训新员工',
    description: '为新入职员工进行系统操作培训',
    priority: 'low',
    status: 'pending',
    deadline: '2026-01-05',
    assignee: '赵六'
  },
  {
    id: 5,
    title: '优化数据库性能',
    description: '分析数据库性能瓶颈并进行优化调整',
    priority: 'normal',
    status: 'completed',
    deadline: '2025-12-28',
    assignee: '张三'
  }
])

// 计算属性
const unreadNewsCount = computed(() => {
  return newsList.value.filter(news => !news.isRead).length
})

const pendingTodosCount = computed(() => {
  return todoList.value.filter(todo => todo.status === 'pending').length
})

const inProgressTodosCount = computed(() => {
  return todoList.value.filter(todo => todo.status === 'in_progress').length
})

// 优先级颜色映射
const priorityColors = {
  high: '#f56c6c',
  normal: '#e6a23c',
  low: '#67c23a'
}

// 类型颜色映射
const typeColors = {
  system: '#409eff',
  device: '#67c23a',
  security: '#f56c6c',
  maintenance: '#e6a23c',
  backup: '#909399'
}

// 状态颜色映射
const statusColors = {
  pending: '#e6a23c',
  in_progress: '#409eff',
  completed: '#67c23a'
}

// 状态文本映射
const statusTexts = {
  pending: '待处理',
  in_progress: '进行中',
  completed: '已完成'
}

// 方法
const handleQuickAction = (action: string) => {
  switch (action) {
    case 'createWorkOrder':
      ElMessage.info('跳转到创建工单页面')
      break
    case 'deviceMonitor':
      ElMessage.info('跳转到设备监控页面')
      break
    case 'alarmHandle':
      ElMessage.info('跳转到告警处理页面')
      break
    case 'dataAnalysis':
      ElMessage.info('跳转到数据分析页面')
      break
    default:
      ElMessage.info(`执行操作: ${action}`)
  }
}

const markNewsAsRead = (newsId: number) => {
  const news = newsList.value.find(n => n.id === newsId)
  if (news) {
    news.isRead = true
    ElMessage.success('已标记为已读')
  } else {
    ElMessage.warning('未找到该消息')
  }
}

const markNewsAsUnread = (newsId: number) => {
  const news = newsList.value.find(n => n.id === newsId)
  if (news) {
    news.isRead = false
    ElMessage.success('已标记为未读')
  } else {
    ElMessage.warning('未找到该消息')
  }
}

const updateTodoStatus = (todoId: number, status: string) => {
  const todo = todoList.value.find(t => t.id === todoId)
  if (todo) {
    todo.status = status
    ElMessage.success(`任务状态已更新为: ${statusTexts[status as keyof typeof statusTexts]}`)
  } else {
    ElMessage.warning('未找到该任务')
  }
}

const deleteTodo = (todoId: number) => {
  const index = todoList.value.findIndex(t => t.id === todoId)
  if (index > -1) {
    todoList.value.splice(index, 1)
    ElMessage.success('任务已删除')
  } else {
    ElMessage.warning('未找到该任务')
  }
}

// 模拟数据更新
onMounted(() => {
  // 这里可以添加定时器来模拟实时数据更新
  setInterval(() => {
    // 模拟统计数据变化
    if (stats.value && stats.value.length >= 4) {
      stats.value[0]!.value = (1234 + Math.floor(Math.random() * 20 - 10)).toString()
      stats.value[1]!.value = (1189 + Math.floor(Math.random() * 15 - 7)).toString()
      stats.value[2]!.value = (23 + Math.floor(Math.random() * 6 - 3)).toString()
      stats.value[3]!.value = (45 + Math.floor(Math.random() * 8 - 4)).toString()
    }
  }, 30000) // 每30秒更新一次
})
</script>

<template>
  <div class="workbench-container">
    <!-- 顶部统计区域 -->
    <div class="stats-section">
      <el-row :gutter="16">
        <el-col
          v-for="stat in stats"
          :key="stat.title"
          :xs="24"
          :sm="12"
          :md="6"
        >
          <el-card class="stat-card" shadow="hover">
            <div class="stat-content">
              <div class="stat-icon" :style="{ backgroundColor: stat.color + '20', color: stat.color }">
                <el-icon size="24">
                  <component :is="stat.icon" />
                </el-icon>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ stat.value }}</div>
                <div class="stat-title">{{ stat.title }}</div>
                <div class="stat-trend" :style="{ color: stat.trend.startsWith('+') ? '#67c23a' : '#f56c6c' }">
                  {{ stat.trend }}
                </div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 快捷操作区域 -->
    <div class="actions-section">
      <el-card class="actions-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <el-icon><Plus /></el-icon>
            <span>快捷操作</span>
          </div>
        </template>
        <el-row :gutter="16">
          <el-col
            v-for="action in quickActions"
            :key="action.title"
            :xs="12"
            :sm="6"
          >
            <el-button
              class="action-btn"
              :style="{ borderColor: action.color, color: action.color }"
              @click="handleQuickAction(action.action)"
            >
              <el-icon size="20">
                <component :is="action.icon" />
              </el-icon>
              <span>{{ action.title }}</span>
            </el-button>
          </el-col>
        </el-row>
      </el-card>
    </div>

    <!-- 内容区域 -->
    <el-row :gutter="16" class="content-section">
      <!-- 新闻板块 -->
      <el-col :xs="24" :lg="12">
        <el-card class="news-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <el-icon><Bell /></el-icon>
              <span>消息通知</span>
              <el-badge :value="unreadNewsCount" class="unread-badge">
                <span></span>
              </el-badge>
            </div>
          </template>
          <div class="news-list">
            <div
              v-for="news in newsList"
              :key="news.id"
              class="news-item"
              :class="{ 'unread': !news.isRead }"
            >
              <div class="news-header">
                <div class="news-type" :style="{ backgroundColor: typeColors[news.type as keyof typeof typeColors] }">
                  {{ news.type }}
                </div>
                <div class="news-time">{{ news.time }}</div>
                <div class="news-actions">
                  <el-button
                    v-if="!news.isRead"
                    size="small"
                    type="text"
                    @click="markNewsAsRead(news.id)"
                  >
                    <el-icon><View /></el-icon>
                    标记已读
                  </el-button>
                  <el-button
                    v-else
                    size="small"
                    type="text"
                    @click="markNewsAsUnread(news.id)"
                  >
                    <el-icon><Hide /></el-icon>
                    标记未读
                  </el-button>
                </div>
              </div>
              <div class="news-title" :style="{ color: priorityColors[news.priority as keyof typeof priorityColors] }">
                {{ news.title }}
              </div>
              <div class="news-content">{{ news.content }}</div>
            </div>
          </div>
        </el-card>
      </el-col>

      <!-- 待办事项 -->
      <el-col :xs="24" :lg="12">
        <el-card class="todo-card" shadow="hover">
          <template #header>
            <div class="card-header">
              <el-icon><Check /></el-icon>
              <span>待办事项</span>
              <el-badge :value="pendingTodosCount" class="pending-badge">
                <span></span>
              </el-badge>
            </div>
          </template>
          <div class="todo-list">
            <div
              v-for="todo in todoList"
              :key="todo.id"
              class="todo-item"
            >
              <div class="todo-header">
                <div class="todo-priority" :style="{ backgroundColor: priorityColors[todo.priority as keyof typeof priorityColors] }">
                  {{ todo.priority === 'high' ? '高' : todo.priority === 'normal' ? '中' : '低' }}
                </div>
                <div class="todo-status" :style="{ color: statusColors[todo.status as keyof typeof statusColors] }">
                  {{ statusTexts[todo.status as keyof typeof statusTexts] }}
                </div>
                <div class="todo-actions">
                  <el-dropdown trigger="click">
                    <el-button size="small" type="text">
                      <el-icon><Edit /></el-icon>
                    </el-button>
                    <template #dropdown>
                      <el-dropdown-menu>
                        <el-dropdown-item
                          v-if="todo.status !== 'completed'"
                          @click="updateTodoStatus(todo.id, 'completed')"
                        >
                          标记完成
                        </el-dropdown-item>
                        <el-dropdown-item
                          v-if="todo.status !== 'in_progress'"
                          @click="updateTodoStatus(todo.id, 'in_progress')"
                        >
                          进行中
                        </el-dropdown-item>
                        <el-dropdown-item
                          v-if="todo.status !== 'pending'"
                          @click="updateTodoStatus(todo.id, 'pending')"
                        >
                          待处理
                        </el-dropdown-item>
                        <el-dropdown-item divided @click="deleteTodo(todo.id)">
                          删除任务
                        </el-dropdown-item>
                      </el-dropdown-menu>
                    </template>
                  </el-dropdown>
                </div>
              </div>
              <div class="todo-title">{{ todo.title }}</div>
              <div class="todo-description">{{ todo.description }}</div>
              <div class="todo-footer">
                <span class="todo-assignee">负责人: {{ todo.assignee }}</span>
                <span class="todo-deadline">截止日期: {{ todo.deadline }}</span>
              </div>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped lang="scss">
.workbench-container {
  height: 100%;
  padding: 20px;
  background-color: #f5f7fa;
  overflow-y: auto;
}

.stats-section {
  margin-bottom: 20px;
}

.stat-card {
  height: 100%;

  .stat-content {
    display: flex;
    align-items: center;
    gap: 16px;

    .stat-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 48px;
      height: 48px;
      border-radius: 8px;
    }

    .stat-info {
      flex: 1;

      .stat-value {
        font-size: 24px;
        font-weight: bold;
        color: #303133;
        margin-bottom: 4px;
      }

      .stat-title {
        font-size: 14px;
        color: #606266;
        margin-bottom: 4px;
      }

      .stat-trend {
        font-size: 12px;
        font-weight: 500;
      }
    }
  }
}

.actions-section {
  margin-bottom: 20px;
}

.actions-card {
  .action-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 80px;
    border: 2px solid;
    background-color: transparent;
    transition: all 0.3s;

    &:hover {
      background-color: currentColor;
      color: white !important;
    }

    .el-icon {
      margin-bottom: 8px;
    }
  }
}

.content-section {
  .news-card,
  .todo-card {
    height: 500px;
    overflow: hidden;
  }
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;

  .el-icon {
    color: #409eff;
  }

  .unread-badge,
  .pending-badge {
    margin-left: auto;
  }
}

.news-list {
  height: 420px;
  overflow-y: auto;

  .news-item {
    padding: 12px;
    border-bottom: 1px solid #f0f0f0;
    transition: background-color 0.3s;

    &.unread {
      background-color: #f0f9ff;
      border-left: 3px solid #409eff;
    }

    &:hover {
      background-color: #fafafa;
    }

    .news-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;

      .news-type {
        padding: 2px 8px;
        border-radius: 12px;
        color: white;
        font-size: 12px;
        text-transform: uppercase;
      }

      .news-time {
        font-size: 12px;
        color: #909399;
        margin-left: auto;
      }

      .news-actions {
        opacity: 0;
        transition: opacity 0.3s;
      }
    }

    &:hover .news-actions {
      opacity: 1;
    }

    .news-title {
      font-weight: 500;
      margin-bottom: 4px;
    }

    .news-content {
      font-size: 14px;
      color: #606266;
      line-height: 1.4;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  }
}

.todo-list {
  height: 420px;
  overflow-y: auto;

  .todo-item {
    padding: 12px;
    border-bottom: 1px solid #f0f0f0;
    transition: background-color 0.3s;

    &:hover {
      background-color: #fafafa;
    }

    .todo-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;

      .todo-priority {
        padding: 2px 8px;
        border-radius: 12px;
        color: white;
        font-size: 12px;
      }

      .todo-status {
        font-size: 12px;
        font-weight: 500;
        margin-left: auto;
      }

      .todo-actions {
        opacity: 0;
        transition: opacity 0.3s;
      }
    }

    &:hover .todo-actions {
      opacity: 1;
    }

    .todo-title {
      font-weight: 500;
      margin-bottom: 4px;
      color: #303133;
    }

    .todo-description {
      font-size: 14px;
      color: #606266;
      line-height: 1.4;
      margin-bottom: 8px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .todo-footer {
      display: flex;
      justify-content: space-between;
      font-size: 12px;
      color: #909399;

      .todo-assignee,
      .todo-deadline {
        flex: 1;
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .workbench-container {
    padding: 10px;
  }

  .stat-card .stat-content {
    flex-direction: column;
    text-align: center;
    gap: 8px;
  }

  .actions-card .action-btn {
    height: 60px;
    font-size: 12px;
  }

  .content-section .news-card,
  .content-section .todo-card {
    height: 400px;
    margin-bottom: 16px;
  }
}
</style>

