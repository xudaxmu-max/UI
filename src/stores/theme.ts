// 1. 新增 'nailong' 类型
export type Theme = 'cyberpunk' | 'ink' | 'vangogh' | 'nailong'

export const useThemeStore = defineStore('theme', () => {
  const currentTheme = ref<Theme>(
    (localStorage.getItem('user-theme') as Theme) || 'cyberpunk'
  )

  const setTheme = (theme: Theme) => {
    currentTheme.value = theme
    localStorage.setItem('user-theme', theme)
    applyTheme(theme)
  }

  const applyTheme = (theme: Theme) => {
    const html = document.documentElement
    // 2. 清除旧类名，增加 nailong
    html.classList.remove('theme-cyberpunk', 'theme-ink', 'theme-vangogh', 'theme-nailong')
    html.classList.add(`theme-${theme}`)
  }

  const initialize = () => {
    applyTheme(currentTheme.value)
  }

  return { currentTheme, setTheme, initialize }
})