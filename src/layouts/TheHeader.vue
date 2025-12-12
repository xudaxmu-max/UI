<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useUserStore } from '../stores/user'
import { useThemeStore } from '../stores/theme'
import NlButton from '../shared/ui/NlButton.vue'
import LoginModal from '../shared/ui/LoginModal.vue'
import SearchModal from '../shared/ui/SearchModal.vue'

// 状态控制
const showLogin = ref(false)
const showSearch = ref(false)

// 引入 Store
const userStore = useUserStore()
const themeStore = useThemeStore()

const toggleTheme = () => {
  if (themeStore.currentTheme === 'cyberpunk') {
    themeStore.setTheme('ink')
  } else if (themeStore.currentTheme === 'ink') {
    themeStore.setTheme('vangogh')
  } else if (themeStore.currentTheme === 'vangogh') {
    themeStore.setTheme('nailong') // 🌻 -> 🐲
  } else {
    themeStore.setTheme('cyberpunk') // 🐲 -> 🌙
  }
}

// 初始化
onMounted(() => {
  userStore.initialize()
})
</script>

<template>
  <header class="fixed top-0 left-0 w-full z-50 bg-[var(--bg-primary)]/80 backdrop-blur-md border-b border-[var(--border-color)] transition-colors duration-500">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      
      <router-link to="/" class="flex items-center gap-2 group mr-8">
        <div class="text-2xl group-hover:animate-bounce">🐉</div>
        <span class="font-bold text-xl tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 hidden sm:block">
          NAILONG
        </span>
      </router-link>

      <nav class="hidden md:flex items-center gap-6 flex-1">
        <router-link to="/" class="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors text-sm font-medium">首页</router-link>
        <router-link to="/lab" class="text-[var(--text-secondary)] hover:text-cyan-400 transition-colors text-sm font-medium">实验室</router-link>
        <router-link to="/blog" class="text-[var(--text-secondary)] hover:text-purple-400 transition-colors text-sm font-medium">博客</router-link>
      </nav>

      <div class="flex items-center gap-3">
        
        <button 
          class="w-9 h-9 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 border border-transparent hover:border-[var(--border-color)] transition-all mr-2 cursor-pointer"
          @click="toggleTheme"
          :title="`当前主题: ${themeStore.currentTheme}`"
        >
          <div v-if="themeStore.currentTheme === 'cyberpunk'" class="text-lg animate-fade-in">🌙</div>
          <div v-else-if="themeStore.currentTheme === 'ink'" class="text-lg animate-fade-in text-red-700">🀄</div>
          <div v-else-if="themeStore.currentTheme === 'vangogh'" class="text-lg animate-fade-in">🌻</div>
          <div v-else class="text-lg animate-fade-in">🐲</div>
        </button>

        <button 
          class="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full border border-[var(--border-color)] transition-colors group mr-2"
          @click="showSearch = true"
        >
          <span class="text-sm opacity-70">🔍</span>
          <span class="text-xs text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">搜索...</span>
        </button>
        
        <div v-if="userStore.user">
          <router-link to="/profile" class="flex items-center gap-2 group cursor-pointer">
            <img 
              v-if="userStore.user.user_metadata.avatar_url" 
              :src="userStore.user.user_metadata.avatar_url" 
              class="w-8 h-8 rounded-full border border-cyan-500/30 group-hover:border-cyan-400 transition-all"
            >
            <span class="hidden lg:block text-sm text-cyan-400 group-hover:text-cyan-300 transition-colors">
              {{ userStore.user.user_metadata.full_name || '探索者' }}
            </span>
          </router-link>
        </div>

        <div v-else>
          <NlButton size="sm" variant="primary" @click="showLogin = true">
            登录
          </NlButton>
        </div>

      </div>
    </div>

    <LoginModal :show="showLogin" @close="showLogin = false" />
    <SearchModal :show="showSearch" @close="showSearch = false" />
    
  </header>
</template>

<style scoped>
.router-link-active {
  color: var(--accent-color) !important;
  font-weight: bold;
}

.animate-fade-in {
  animation: fadeIn 0.3s ease;
}
@keyframes fadeIn {
  from { opacity: 0; transform: scale(0.8) rotate(-90deg); }
  to { opacity: 1; transform: scale(1) rotate(0); }
}
</style>