import { defineStore } from 'pinia'
import { ref } from 'vue'
import { supabase } from '../core/supabase'

export const useUserStore = defineStore('user', () => {
  // 1. 定义数据：当前登录的用户
  const user = ref(null)

  // 2. 定义动作：登录
  const loginWithGithub = async () => {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'github',
    })
    if (error) throw error
    return data
  }

  // 3. 定义动作：退出
  const logout = async () => {
    await supabase.auth.signOut()
    user.value = null
  }

  // 4. 初始化：检查有没有旧的登录状态
  const initialize = async () => {
    const { data } = await supabase.auth.getUser()
    if (data.user) {
      user.value = data.user
    }
  }

  return { user, loginWithGithub, logout, initialize }
}, {
  persist: true // 开启持久化，刷新页面不丢失登录状态
})