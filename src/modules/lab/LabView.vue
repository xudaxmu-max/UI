<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue'
import { VueMonacoEditor } from '@guolao/vue-monaco-editor'
import NlButton from '../../shared/ui/NlButton.vue'
import EditorTabs from './components/EditorTabs.vue'
import { useLabStore } from './store'
import { supabase } from '../../core/supabase'
import { useUserStore } from '../../stores/user'
import { useThemeStore } from '../../stores/theme'

const labStore = useLabStore()
const userStore = useUserStore()
const themeStore = useThemeStore()

const isSaving = ref(false)
const previewSrc = ref('')

// 动态计算编辑器主题
const monacoTheme = computed(() => {
  return themeStore.currentTheme === 'ink' ? 'vs' : 'vs-dark'
})

// 运行代码
const runCode = () => {
  // 1. 生成完整 HTML
  const fullCode = labStore.generateFullCode()
  // 2. 创建 Blob URL
  const blob = new Blob([fullCode], { type: 'text/html' })
  // 3. 销毁旧 URL (释放内存)
  if (previewSrc.value) URL.revokeObjectURL(previewSrc.value)
  // 4. 生成新 URL
  previewSrc.value = URL.createObjectURL(blob)
}

const saveCode = async () => {
  if (!userStore.user) return alert('请先登录！')
  isSaving.value = true
  try {
    const { error } = await supabase.from('projects').insert({
      title: 'Lab Project ' + new Date().toLocaleTimeString(),
      code: labStore.generateFullCode(),
      user_id: userStore.user.id
    })
    if (error) throw error
    alert('✅ 保存成功！')
  } catch (e: any) {
    alert('❌ ' + e.message)
  } finally {
    isSaving.value = false
  }
}

// 监听 Tab 切换，更新编辑器语言
const editorLanguage = ref('html')
watch(() => labStore.activeTab, (val) => {
  editorLanguage.value = val
})

onMounted(() => {
  runCode()
})
</script>

<template>
  <div class="h-screen flex flex-col bg-[var(--bg-primary)] pt-16 text-[var(--text-primary)] transition-colors duration-500">
    
    <div class="h-16 flex items-center px-6 justify-between border-b border-[var(--border-color)] bg-[var(--bg-primary)]/80 backdrop-blur-md z-10">
      
      <div class="flex items-center gap-6">
        <div class="flex items-center gap-3 opacity-80">
          <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <div class="i-carbon-chemistry text-lg" />
          </div>
          <div class="flex flex-col">
            <span class="font-bold text-sm tracking-wide leading-none">NAILONG</span>
            <span class="text-[10px] opacity-60 font-mono">IDE v2.0</span>
          </div>
        </div>
        <div class="w-px h-6 bg-[var(--border-color)]"></div>
        <EditorTabs />
      </div>
      
      <div class="flex gap-3">
        <router-link to="/lab/projects">
          <NlButton size="sm" variant="ghost">
            <div class="i-carbon-folder mr-1" /> 我的项目
          </NlButton>
        </router-link>
        <NlButton size="sm" variant="secondary" :loading="isSaving" @click="saveCode">
          <div class="i-carbon-save mr-1" /> 保存云端
        </NlButton>
        <NlButton size="sm" variant="primary" @click="runCode">
          <div class="i-carbon-play-filled mr-1" /> 运行
        </NlButton>
      </div>
    </div>

    <div class="flex-1 flex overflow-hidden p-4 gap-4">
      
      <div class="w-1/2 flex flex-col rounded-2xl overflow-hidden border border-[var(--border-color)] shadow-xl bg-[var(--bg-secondary)] transition-colors duration-500">
        
        <VueMonacoEditor
          :key="labStore.activeTab"
          v-model:value="labStore.currentCode"
          :theme="monacoTheme" 
          :language="editorLanguage"
          :options="{
            automaticLayout: true,
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: 'JetBrains Mono, monospace',
            padding: { top: 20 },
            scrollBeyondLastLine: false,
            roundedSelection: true,
          }"
          class="flex-1"
        />

        <div class="h-8 bg-[var(--bg-primary)] border-t border-[var(--border-color)] flex items-center justify-between px-4 text-xs font-mono text-[var(--text-secondary)]">
          <div class="flex items-center gap-4">
            <span><span class="i-carbon-branch mr-1"/> main</span>
            <span>UTF-8</span>
          </div>
          <div>{{ editorLanguage.toUpperCase() }}</div>
        </div>
      </div>

      <div class="w-1/2 flex flex-col rounded-2xl overflow-hidden border border-[var(--border-color)] shadow-xl bg-white">
        <div class="h-10 bg-gray-100 border-b border-gray-200 flex items-center px-4 gap-4">
          <div class="flex gap-1.5">
            <div class="w-3 h-3 rounded-full bg-red-400 border border-red-500/20"></div>
            <div class="w-3 h-3 rounded-full bg-yellow-400 border border-yellow-500/20"></div>
            <div class="w-3 h-3 rounded-full bg-green-400 border border-green-500/20"></div>
          </div>
          <button @click="runCode" class="text-gray-400 hover:text-gray-600 transition-colors">
            <div class="i-carbon-renew" />
          </button>
          <div class="flex-1 h-7 bg-white rounded-md border border-gray-200 flex items-center px-3 text-xs text-gray-500 font-mono shadow-sm">
            <div class="i-carbon-locked text-gray-400 mr-2" />
            localhost:5173/preview
          </div>
        </div>

        <div class="flex-1 relative bg-white">
          <iframe 
            v-if="previewSrc"
            :key="previewSrc"
            :src="previewSrc" 
            class="w-full h-full border-none"
            sandbox="allow-scripts allow-modals"
          ></iframe>
          <div v-else class="w-full h-full flex flex-col items-center justify-center text-gray-300">
            <div class="text-6xl mb-4 opacity-50">⚡</div>
            <p>点击“运行”编译代码</p>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>