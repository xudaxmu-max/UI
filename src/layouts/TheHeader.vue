<script setup lang="ts">
import { ref } from 'vue'
import { useThemeStore } from '../stores/theme'
import { useUserStore } from '../stores/user'
import SearchModal from '../shared/ui/SearchModal.vue'

const themeStore = useThemeStore()
const userStore = useUserStore()
const isSearchOpen = ref(false)

const toggleTheme = () => {
  if (themeStore.currentTheme === 'cyberpunk') themeStore.setTheme('ink')
  else if (themeStore.currentTheme === 'ink') themeStore.setTheme('vangogh')
  else if (themeStore.currentTheme === 'vangogh') themeStore.setTheme('nailong')
  else if (themeStore.currentTheme === 'nailong') themeStore.setTheme('galaxy')
  else if (themeStore.currentTheme === 'galaxy') themeStore.setTheme('abyss')
  else themeStore.setTheme('cyberpunk')
}
</script>

<template>
  <header class="fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md border-b border-[var(--border-color)] bg-[var(--bg-primary)]/80">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      
      <router-link to="/" class="flex items-center gap-2 group no-underline">
        <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent-color)] to-purple-600 flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform">
          <img v-if="themeStore.currentTheme === 'nailong'" src="https://api.dicebear.com/7.x/notionists/svg?seed=Nailong" class="w-6 h-6 rounded">
          <span v-else>N</span>
        </div>
        <span class="font-bold text-xl tracking-tight text-[var(--text-primary)]">
          NAILONG
        </span>
      </router-link>

      <nav class="hidden md:flex items-center gap-1">
        <router-link 
          v-for="item in [
            { name: '首页', path: '/', icon: 'i-carbon-home' },
            { name: '实验室', path: '/lab', icon: 'i-carbon-chemistry' },
            { name: '博客', path: '/blog', icon: 'i-carbon-blog' }
          ]" 
          :key="item.path"
          :to="item.path"
          class="px-4 py-2 rounded-full text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)] transition-all flex items-center gap-2 no-underline"
          active-class="!text-[var(--accent-color)] font-bold bg-[var(--bg-secondary)]/50"
        >
          <div :class="item.icon" class="text-lg"></div>
          {{ item.name }}
        </router-link>
      </nav>

      <div class="flex items-center gap-3">
        
        <button 
          class="w-9 h-9 flex items-center justify-center rounded-full hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-all"
          @click="toggleTheme"
        >
          <div v-if="themeStore.currentTheme === 'cyberpunk'" class="animate-fade-in">🌙</div>
          <div v-else-if="themeStore.currentTheme === 'ink'" class="animate-fade-in text-red-700">🀄</div>
          <div v-else-if="themeStore.currentTheme === 'vangogh'" class="animate-fade-in">🌻</div>
          <div v-else-if="themeStore.currentTheme === 'nailong'" class="animate-fade-in">🐲</div>
          <div v-else-if="themeStore.currentTheme === 'galaxy'" class="animate-fade-in">🌌</div>
          <div v-else class="animate-fade-in text-red-600">👹</div>
        </button>

        <button 
          @click="isSearchOpen = true"
          class="flex items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)]/30 hover:border-[var(--accent-color)] transition-colors text-xs text-[var(--text-secondary)]"
        >
          <div class="i-carbon-search text-sm"></div>
          <span class="hidden sm:inline opacity-70">搜索...</span>
          <span class="hidden sm:inline ml-2 px-1 rounded bg-[var(--border-color)] text-[10px]">Ctrl K</span>
        </button>

        <router-link to="/lab" class="hidden sm:flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-orange-500 to-yellow-500 text-white text-xs font-bold shadow-lg shadow-orange-500/20 hover:scale-105 transition-transform active:scale-95 no-underline">
          <div class="i-carbon-rocket"></div>
          启动
        </router-link>

        <div class="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-200 to-gray-400 overflow-hidden cursor-pointer border border-[var(--border-color)]">
          <img :src="userStore.user?.user_metadata?.avatar_url || 'https://api.dicebear.com/7.x/notionists/svg?seed=Felix'" class="w-full h-full object-cover">
        </div>

      </div>
    </div>
    <SearchModal :isOpen="isSearchOpen" @close="isSearchOpen = false" />
  </header>
</template>