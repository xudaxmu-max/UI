<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../../core/supabase'

const props = defineProps<{ show: boolean }>()
const emit = defineEmits(['close'])
const router = useRouter()

const query = ref('')
const loading = ref(false)
const blogResults = ref<any[]>([])
const projectResults = ref<any[]>([])
const searchInput = ref<HTMLInputElement | null>(null)

const performSearch = async () => {
  if (!query.value.trim()) {
    blogResults.value = []
    projectResults.value = []
    return
  }
  loading.value = true
  try {
    const { data: posts } = await supabase.from('posts').select('id, title').ilike('title', `%${query.value}%`).limit(3)
    const { data: projects } = await supabase.from('projects').select('id, title').ilike('title', `%${query.value}%`).limit(3)
    blogResults.value = posts || []
    projectResults.value = projects || []
  } finally {
    loading.value = false
  }
}

let timeout: any
const onInput = () => {
  clearTimeout(timeout)
  timeout = setTimeout(performSearch, 300)
}

const go = (path: string) => {
  router.push(path)
  emit('close')
}

watch(() => props.show, (val) => {
  if (val) {
    nextTick(() => searchInput.value?.focus())
  } else {
    query.value = ''
    blogResults.value = []
    projectResults.value = []
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="show" class="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm" @click="emit('close')"></div>
    </Transition>

    <Transition name="pop-down">
      <div 
        v-if="show" 
        class="fixed top-24 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-[101] 
               bg-slate-900/90 backdrop-blur-xl border border-white/20 shadow-2xl"
        style="border-radius: 24px; overflow: hidden;"
      >
        
        <div class="p-4">
          <div 
            class="flex items-center w-full h-14 bg-black/50 border border-white/10 transition-colors focus-within:border-cyan-400/50 focus-within:bg-black/70"
            style="border-radius: 9999px; padding-left: 1rem; padding-right: 0.5rem;"
          >
            
            <span class="text-2xl mr-3 opacity-80">🔍</span>
            
            <input 
              ref="searchInput"
              v-model="query"
              @input="onInput"
              type="text" 
              class="flex-1 bg-transparent border-none outline-none text-white text-lg placeholder-gray-500 h-full font-medium"
              placeholder="搜索文章、代码或灵感..."
            >
            
            <button 
              @click="emit('close')" 
              class="w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/30 text-gray-300 hover:text-white transition-all cursor-pointer shrink-0 ml-2"
              style="border-radius: 50%;"
              title="关闭"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <div v-if="query" class="border-t border-white/10 max-h-[60vh] overflow-y-auto px-2 pb-2 custom-scrollbar">
          
          <div v-if="loading" class="text-gray-500 py-6 text-center">
            正在搜索...
          </div>
          
          <div v-else-if="blogResults.length === 0 && projectResults.length === 0" class="text-gray-500 py-6 text-center">
            没有找到结果
          </div>

          <div v-else class="grid gap-2 mt-2 px-2 pb-2">
            <div v-if="blogResults.length > 0">
              <div class="text-xs text-cyan-400 font-bold mb-2 uppercase px-2 mt-2">文章 Blog</div>
              <div 
                v-for="p in blogResults" :key="p.id"
                @click="go(`/blog/${p.id}`)"
                class="flex items-center gap-3 p-3 hover:bg-white/10 rounded-xl cursor-pointer transition-colors"
                style="border-radius: 12px;"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                <span class="text-gray-200 font-medium">{{ p.title }}</span>
              </div>
            </div>

            <div v-if="projectResults.length > 0">
              <div class="text-xs text-purple-400 font-bold mb-2 uppercase px-2 mt-2">实验室 Lab</div>
              <div 
                v-for="p in projectResults" :key="p.id"
                @click="go(`/lab?id=${p.id}`)"
                class="flex items-center gap-3 p-3 hover:bg-white/10 rounded-xl cursor-pointer transition-colors"
                style="border-radius: 12px;"
              >
                 <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31"></path><path d="M14 2v7.31"></path><path d="M8.5 2h7"></path><path d="M14 9.3a6.5 6.5 0 1 1-4 0"></path></svg>
                <span class="text-gray-200 font-medium">{{ p.title }}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.pop-down-enter-active, .pop-down-leave-active { transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1); }
.pop-down-enter-from, .pop-down-leave-to { transform: translate(-50%, -20px) scale(0.95); opacity: 0; }

/* 自定义滚动条 */
.custom-scrollbar::-webkit-scrollbar { width: 6px; }
.custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
.custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 10px; }
</style>