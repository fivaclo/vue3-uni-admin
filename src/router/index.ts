import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import Layout from '../components/layout/Layout.vue'

export const HOME_PAGE = {
  path: 'home',
  fullPath: '/home',
  name: 'home',
  icon: 'House'
}

// 路由配置 - 单一数据源
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: Layout,
    redirect: HOME_PAGE.fullPath,
    children: [
      {
        path: HOME_PAGE.path,
        name: HOME_PAGE.name,
        component: () => import('../views/SituationView.vue'),
        meta: { title: '工作台', icon: HOME_PAGE.icon },
      },
      {
        path: 'perception',
        meta: { title: '数智大屏', icon: 'View' },
        children: [
          {
            path: 'video',
            meta: { title: '实时视频融合', icon: 'VideoCamera' },
            children: [
              {
                path: 'live',
                name: 'video-live',
                component: () => import('../views/VideoLiveView.vue'),
                meta: { title: '实时监控', icon: 'Monitor' },
              },
              {
                path: 'playback',
                name: 'video-playback',
                component: () => import('../views/VideoPlaybackView.vue'),
                meta: { title: '录像回放', icon: 'VideoCamera' },
              },
              {
                path: 'archive',
                meta: { title: '视频归档', icon: 'Document' },
                children: [
                  {
                    path: 'list',
                    name: 'archive-list',
                    component: () => import('../views/ArchiveListView.vue'),
                    meta: { title: '归档列表', icon: 'Document' },
                  },
                  {
                    path: 'search',
                    name: 'archive-search',
                    component: () => import('../views/ArchiveSearchView.vue'),
                    meta: { title: '归档检索', icon: 'Folder' },
                  },
                ],
              },
            ],
          },
          {
            path: 'monitor',
            name: 'monitor',
            component: () => import('../views/MonitorView.vue'),
            meta: { title: '设备在途监控', icon: 'Monitor', keepAlive: true },
          },
          {
            path: 'alarm',
            meta: { title: '设备健康告警', icon: 'Warning' },
            children: [
              {
                path: 'realtime',
                name: 'alarm-realtime',
                component: () => import('../views/AlarmRealtimeView.vue'),
                meta: { title: '实时告警', icon: 'Warning' },
              },
              {
                path: 'history',
                name: 'alarm-history',
                component: () => import('../views/AlarmHistoryView.vue'),
                meta: { title: '历史告警', icon: 'Document' },
              },
            ],
          },
        ],
      },
      {
        path: 'workorder',
        meta: { title: '表单表格', icon: 'Edit' },
        children: [
          {
            path: 'create',
            name: 'workorder-create',
            component: () => import('../views/WorkOrderCreateView.vue'),
            meta: { title: '创建工单', icon: 'Edit' },
          },
          {
            path: 'list',
            name: 'workorder-list',
            component: () => import('../views/WorkOrderListView.vue'),
            meta: { title: '工单列表', icon: 'Document' },
          },
        ],
      },
      {
        path: 'deduction',
        name: 'deduction',
        component: () => import('../views/DeductionView.vue'),
        meta: { title: '决策推演', icon: 'DataAnalysis' },
      },
      {
        path: 'dispatch',
        name: 'dispatch',
        component: () => import('../views/DispatchView.vue'),
        meta: { title: '指挥调度', icon: 'ShoppingCart' },
      },
      {
        path: 'model',
        name: 'model',
        component: () => import('../views/ModelView.vue'),
        meta: { title: '模型工厂', icon: 'Setting' },
      },
      {
        path: 'base',
        name: 'base',
        component: () => import('../views/BaseView.vue'),
        meta: { title: '数字基座', icon: 'Grid' },
      },
      {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: () => import('@/views/NotFoundView.vue'),
        meta: { title: '页面不存在', icon: 'Empty', hidenMenu: true },
      }
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// 导出路由配置，供菜单生成使用
export { routes }

export default router
