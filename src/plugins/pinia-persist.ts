import type { PiniaPluginContext } from 'pinia'

interface PersistOptions {
  key?: string
  storage?: Storage
  paths?: string[]
}

/**
 * Pinia 持久化插件
 * 将 store 数据持久化到 sessionStorage 或 localStorage
 */
export function piniaPersistPlugin(context: PiniaPluginContext) {
  const { store, options } = context

  // 检查是否配置了 persist 选项
  if (options.persist) {
    const persistOptions = options.persist as PersistOptions
    const storage = persistOptions.storage || sessionStorage
    const key = persistOptions.key || `pinia-${store.$id}`
    const paths = persistOptions.paths || []

    // 从存储中恢复数据
    try {
      const stored = storage.getItem(key)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (paths.length > 0) {
          // 只恢复指定的路径
          paths.forEach((path) => {
            const value = getNestedValue(parsed, path)
            if (value !== undefined) {
              setNestedValue(store.$state, path, value)
            }
          })
        } else {
          // 恢复整个 state
          store.$patch(parsed)
        }
      }
    } catch (error) {
      console.warn(`Failed to restore state for store "${store.$id}":`, error)
    }

    // 监听 state 变化，保存到存储
    store.$subscribe((mutation, state) => {
      try {
        let dataToStore: any

        if (paths.length > 0) {
          // 只保存指定的路径
          dataToStore = {}
          paths.forEach((path) => {
            const value = getNestedValue(state, path)
            if (value !== undefined) {
              setNestedValue(dataToStore, path, value)
            }
          })
        } else {
          // 保存整个 state
          dataToStore = state
        }

        storage.setItem(key, JSON.stringify(dataToStore))
      } catch (error) {
        console.warn(`Failed to persist state for store "${store.$id}":`, error)
      }
    })
  }
}

/**
 * 获取嵌套对象的值
 */
function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => current?.[key], obj)
}

/**
 * 设置嵌套对象的值
 */
function setNestedValue(obj: any, path: string, value: any): void {
  const keys = path.split('.')
  const lastKey = keys.pop()!
  const target = keys.reduce((current, key) => {
    if (!current[key]) {
      current[key] = {}
    }
    return current[key]
  }, obj)
  target[lastKey] = value
}

