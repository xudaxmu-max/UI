<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { VueMonacoEditor } from '@guolao/vue-monaco-editor'
import NlButton from '../../shared/ui/NlButton.vue'
import { supabase } from '../../core/supabase'
import { useUserStore } from '../../stores/user'

const router = useRouter()
const userStore = useUserStore()
const isPublishing = ref(false)

// 文章数据模型
const post = ref({
  title: '',
  desc: '',
  cover: 'bg-gradient-to-br from-purple-500 to-pink-500', // 默认封面
  content: '# 在这里开始你的创作...\n\n支持 **Markdown** 语法！', // 👈 注意这里！必须要有逗号
  is_premium: false // 新增的开关状态
})

// 发布文章
const publishPost = async () => {
  if (!post.value.title || !post.value.content) {
    alert('标题和内容不能为空！')
    return
  }

  isPublishing.value = true
  try {
    const { error } = await supabase.from('posts').insert({
      title: post.value.title,
      description: post.value.desc || post.value.content.slice(0, 100) + '...', // 🟢 修正这里
      cover: post.value.cover,
      content: post.value.content,
      user_id: userStore.user?.id,
      is_premium: post.value.is_premium // 👈 新增这一行
    })

    if (error) throw error
    
    alert('🎉 发布成功！')
    router.push('/blog')
  } catch (e: any) {
    alert('发布失败：' + e.message)
  } finally {
    isPublishing.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 pt-24 px-4 pb-12">
    <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      
      <div class="lg:col-span-1 space-y-6">
        <h1 class="text-3xl font-bold text-white mb-8">创作中心</h1>
        
        <div class="space-y-2">
          <label class="text-sm text-gray-400">文章标题</label>
          <input 
            v-model="post.title"
            type="text" 
            class="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none transition-colors"
            placeholder="输入一个吸引人的标题..."
          >
        </div>

        <div class="space-y-2">
          <label class="text-sm text-gray-400">简短摘要</label>
          <textarea 
            v-model="post.desc"
            rows="4"
            class="w-full bg-slate-900 border border-white/10 rounded-lg px-4 py-3 text-white focus:border-cyan-500 focus:outline-none transition-colors resize-none"
            placeholder="这篇文章关于什么？"
          ></textarea>
        </div>

        <div class="space-y-2">
          <label class="text-sm text-gray-400">封面风格</label>
          <div class="grid grid-cols-4 gap-2">
            <div 
              v-for="color in ['from-purple-500 to-pink-500', 'from-cyan-500 to-blue-500', 'from-green-400 to-emerald-600', 'from-orange-400 to-red-500']"
              :key="color"
              @click="post.cover = `bg-gradient-to-br ${color}`"
              class="w-8 h-8 rounded-full cursor-pointer ring-2 ring-offset-2 ring-offset-slate-950 transition-all"
              :class="[
                `bg-gradient-to-br ${color}`,
                post.cover.includes(color) ? 'ring-white' : 'ring-transparent'
              ]"
            ></div>
          </div>
        </div>

        <div class="flex items-center justify-between bg-slate-900 border border-white/10 p-4 rounded-lg mt-4">
          <div>
            <div class="text-sm text-white font-bold flex items-center gap-2">
              <div class="i-carbon-locked text-yellow-400" />
              VIP 专享文章
            </div>
            <div class="text-xs text-gray-500">只有 PRO 会员才能阅读</div>
          </div>
          
          <button 
            class="w-12 h-6 rounded-full transition-colors relative"
            :class="post.is_premium ? 'bg-cyan-500' : 'bg-slate-700'"
            @click="post.is_premium = !post.is_premium"
          >
            <div 
              class="w-4 h-4 bg-white rounded-full absolute top-1 transition-all"
              :class="post.is_premium ? 'left-7' : 'left-1'"
            ></div>
          </button>
        </div>
        <div class="pt-6">
          <NlButton block variant="primary" :loading="isPublishing" @click="publishPost">
            🚀 发布文章
          </NlButton>
        </div>
      </div>

      <div class="lg:col-span-2 h-[600px] bg-slate-900 border border-white/10 rounded-xl overflow-hidden flex flex-col">
        <div class="bg-white/5 px-4 py-2 text-xs text-gray-500 border-b border-white/5">
          MARKDOWN 编辑器
        </div>
        <VueMonacoEditor
          v-model:value="post.content"
          theme="vs-dark"
          language="markdown"
          :options="{
            automaticLayout: true,
            minimap: { enabled: false },
            fontSize: 16,
            fontFamily: 'JetBrains Mono, monospace',
            wordWrap: 'on',
            padding: { top: 16 }
          }"
        />
      </div>

    </div>
  </div>
</template>