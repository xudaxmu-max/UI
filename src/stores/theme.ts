// src/stores/theme.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

// 增加 'galaxy'
export type Theme = 'cyberpunk' | 'ink' | 'vangogh' | 'nailong' | 'galaxy'| 'abyss'

// 定义并导出 Pinia Store
export const useThemeStore = defineStore('theme', () => {
  
  // 1. 状态：获取本地存储的主题，如果没有则默认为 'cyberpunk'
  const currentTheme = ref<Theme>(
    (localStorage.getItem('user-theme') as Theme) || 'cyberpunk'
  )

  // 2. 核心逻辑：将主题类名应用到 HTML 根元素
  const applyTheme = (theme: Theme) => {
    const html = document.documentElement
    
    // 移除所有旧的主题类名
    html.classList.remove('theme-cyberpunk', 'theme-ink', 'theme-vangogh', 'theme-nailong', 'theme-galaxy', 'theme-abyss')
    
    // 添加新的主题类名
    html.classList.add(`theme-${theme}`)
  }
  
  // 3. 动作：设置新主题，并更新本地存储和 DOM
  const setTheme = (theme: Theme) => {
    currentTheme.value = theme
    localStorage.setItem('user-theme', theme)
    applyTheme(theme)
  }

  // 4. 初始化：在应用启动时，确保当前主题被正确应用
  const initialize = () => {
    applyTheme(currentTheme.value)
  }

  // 暴露给外部的方法和状态
  return { currentTheme, setTheme, initialize }
})