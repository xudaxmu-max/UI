<script setup lang="ts">
import NlButton from '../../shared/ui/NlButton.vue'
import NebulaScene from './components/NebulaScene.vue'
import MagneticButton from '../../shared/ui/MagneticButton.vue'
import { useThemeStore } from '../../stores/theme'

const themeStore = useThemeStore()
</script>

<template>
  <div class="relative w-full h-screen bg-[var(--bg-primary)] overflow-hidden transition-colors duration-500">
    
    <div class="absolute inset-0 z-0">
      <NebulaScene />
    </div>

    <div 
      class="absolute inset-0 z-10 pointer-events-none transition-colors duration-1000"
      :class="{
        'bg-gradient-to-t from-[#fdfbf7] via-transparent to-transparent': themeStore.currentTheme === 'ink',
        'bg-gradient-to-t from-[#0b1026] via-transparent to-[#0b1026]/50': themeStore.currentTheme === 'vangogh',
        'bg-gradient-to-t from-[#050508] via-transparent to-[#050508]/50': themeStore.currentTheme === 'cyberpunk',
        'bg-gradient-to-t from-[#FFF9E6] via-transparent to-[#FFF9E6]/50': themeStore.currentTheme === 'nailong'
      }"
    ></div>

    <div class="relative z-20 h-full flex flex-col justify-center items-center text-center px-4 pointer-events-none">
      
      <div class="pointer-events-auto space-y-6 max-w-4xl p-8 rounded-[2rem] border border-white/10 backdrop-blur-md bg-white/5 shadow-2xl transition-all duration-500 hover:shadow-cyan-500/10 hover:border-white/20">
        
        <h1 class="text-5xl md:text-7xl font-black tracking-tight">
          <span 
            class="text-transparent bg-clip-text animate-pulse transition-all duration-500"
            :class="{
              'bg-gradient-to-r from-gray-900 via-gray-700 to-red-800': themeStore.currentTheme === 'ink',
              'bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-200': themeStore.currentTheme === 'vangogh',
              'bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600': themeStore.currentTheme === 'cyberpunk',
              'bg-gradient-to-r from-[#FFD93D] via-[#FF6B6B] to-[#FFD93D]': themeStore.currentTheme === 'nailong'
            }"
          >
            NAILONG
          </span>
          <br />
          <span class="text-[var(--text-primary)] text-4xl md:text-6xl mt-2 block font-display tracking-widest">
            PLATFORM
          </span>
        </h1>
        
        <p class="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          探索 · 创造 · 进化 <br>
          <span class="text-sm opacity-70">基于 Vue 3 + WebGL 的下一代创作者生态系统</span>
        </p>

        <div class="flex flex-col md:flex-row gap-4 justify-center mt-8 items-center">
          <router-link to="/lab">
            <MagneticButton>进入实验室</MagneticButton>
          </router-link>
          
          <router-link to="/blog">
            <NlButton variant="outline" size="lg">阅读文档</NlButton>
          </router-link>
        </div>
      </div>

    </div>
  </div>
</template>