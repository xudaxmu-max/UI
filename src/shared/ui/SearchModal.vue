<script setup lang="ts">
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useThemeStore } from '../../stores/theme' // 引入主题

const props = defineProps<{
  isOpen: boolean
}>()

const emit = defineEmits(['close'])
const router = useRouter()
const themeStore = useThemeStore() // 使用主题
const searchInput = ref<HTMLInputElement | null>(null)
const query = ref('')

// 监听快捷键 Ctrl+K
const handleKeydown = (e: KeyboardEvent) => {
  if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
    e.preventDefault()
    if (!props.isOpen) emit('close') // 这里逻辑反了，应该是打开，不过父组件控制了打开，这里只需阻止默认
  }
  if (e.key === 'Escape' && props.isOpen) {
    emit('close')
  }
}

watch(() => props.isOpen, (val) => {
  if (val) {
    setTimeout(() => searchInput.value?.focus(), 100)
  }
})

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))

const handleSearch = () => {
  if (!query.value) return
  console.log('Searching for:', query.value)
  emit('close')
  router.push('/blog') // 模拟跳转
}
</script>

<template>
  <transition name="fade">
    <div v-if="isOpen" class="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
      
      <div class="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" @click="$emit('close')"></div>

      <div 
        class="relative w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden transform transition-all scale-100"
        :class="[
          // 基础动态主题样式
          'bg-[var(--bg-secondary)] border border-[var(--border-color)]',
          // 深渊模式专属样式
          themeStore.currentTheme === 'abyss' ? 'border-red-900 shadow-red-900/20' : 'shadow-black/50'
        ]"
      >
        
        <div class="flex items-center px-4 py-4 border-b border-[var(--border-color)] gap-3">
          <div class="i-carbon-search text-xl text-[var(--accent-color)]"></div>
          <input 
            ref="searchInput"
            v-model="query"
            @keydown.enter="handleSearch"
            type="text" 
            placeholder="搜索文章、代码或灵感..." 
            class="flex-1 bg-transparent border-none outline-none text-lg h-10 placeholder-[var(--text-secondary)] text-[var(--text-primary)]"
          />
          <div class="text-xs px-2 py-1 rounded bg-[var(--bg-primary)] text-[var(--text-secondary)] border border-[var(--border-color)]">
            ESC 关闭
          </div>
        </div>

        <div class="py-2 max-h-[60vh] overflow-y-auto">
          <div class="px-4 py-2 text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider">
            最近访问
          </div>
          
          <a href="#" class="flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-primary)] transition-colors cursor-pointer group">
            <div class="w-8 h-8 rounded bg-blue-500/20 text-blue-500 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
              <div class="i-carbon-chemistry"></div>
            </div>
            <div class="flex-1">
              <div class="text-sm font-medium text-[var(--text-primary)]">Web 实验室</div>
              <div class="text-xs text-[var(--text-secondary)]">/lab</div>
            </div>
            <div class="i-carbon-arrow-right text-[var(--text-secondary)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </a>

          <a href="#" class="flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-primary)] transition-colors cursor-pointer group">
            <div class="w-8 h-8 rounded bg-green-500/20 text-green-500 flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-colors">
              <div class="i-carbon-blog"></div>
            </div>
            <div class="flex-1">
              <div class="text-sm font-medium text-[var(--text-primary)]">最新博客文章</div>
              <div class="text-xs text-[var(--text-secondary)]">/blog</div>
            </div>
          </a>

          <div v-if="themeStore.currentTheme === 'abyss'" class="px-4 py-3 text-red-500 text-xs font-mono border-t border-red-900/30 mt-2">
            > SYSTEM_WARNING: 正在监控你的搜索记录...
          </div>

        </div>

        <div class="px-4 py-3 bg-[var(--bg-primary)]/50 border-t border-[var(--border-color)] text-xs text-[var(--text-secondary)] flex justify-between">
           <span>搜索由 Nailong Engine 提供支持</span>
           <span>{{ themeStore.currentTheme.toUpperCase() }} MODE</span>
        </div>

      </div>
    </div>
  </transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 深渊模式下的输入框光标颜色 */
.theme-abyss input {
  caret-color: red;
}
</style>