<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MarkdownIt from 'markdown-it'
import 'highlight.js/styles/atom-one-dark.css' 
import hljs from 'highlight.js'
import { supabase } from '../../core/supabase'
import { useUserStore } from '../../stores/user' // 引入用户状态
import NlButton from '../../shared/ui/NlButton.vue'
import CommentSection from './components/CommentSection.vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
const post = ref<any>(null)
const loading = ref(true)

// 判断是否有权限阅读
const canRead = computed(() => {
  if (!post.value) return false
  // 如果是免费文章，谁都能看
  if (!post.value.is_premium) return true
  // 如果是 VIP 文章，只有登录用户能看 (这里简化逻辑，暂定登录=VIP)
  return !!userStore.user
})

const md = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  highlight: function (str, lang) {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return '<pre class="hljs"><code>' +
               hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
               '</code></pre>'
      } catch (__) {}
    }
    return '<pre class="hljs"><code>' + md.utils.escapeHtml(str) + '</code></pre>'
  }
})

const fetchPost = async () => {
  const id = route.params.id
  if (!id) return

  try {
    const { data, error } = await supabase
      .from('posts')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    post.value = data
  } catch (e) {
    console.error('文章加载失败', e)
  } finally {
    loading.value = false
  }
}

const htmlContent = computed(() => {
  return post.value ? md.render(post.value.content) : ''
})

onMounted(() => {
  fetchPost()
})
</script>

<template>
  <div class="min-h-screen bg-slate-950 pt-24 px-4 pb-20">
    
    <div v-if="loading" class="text-center text-gray-500 mt-20">加载中...</div>

    <div v-else-if="!post" class="text-center text-gray-400 mt-20">
      <h1 class="text-2xl mb-4">404 - 文章未找到</h1>
      <button @click="router.push('/blog')" class="text-cyan-400 hover:underline">返回列表</button>
    </div>

    <article v-else class="max-w-3xl mx-auto animate-fade-in relative">
      
      <header class="mb-10 text-center">
        <div v-if="post.is_premium" class="flex justify-center mb-4">
          <span class="px-3 py-1 bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 rounded-full text-xs font-bold flex items-center gap-1">
            <div class="i-carbon-locked" /> VIP 专享
          </span>
        </div>

        <div class="text-cyan-400 mb-4 text-sm font-mono opacity-80">
          {{ new Date(post.created_at).toLocaleDateString() }}
        </div>
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          {{ post.title }}
        </h1>
        <div v-if="post.cover" :class="`h-64 w-full rounded-2xl mb-10 ${post.cover} opacity-80`"></div>
      </header>

      <div class="relative">
        <div 
          class="prose prose-lg prose-invert max-w-none prose-headings:text-gray-100 prose-p:text-gray-300 prose-a:text-cyan-400"
          :class="{ 'blur-md h-64 overflow-hidden select-none': !canRead }"
          v-html="htmlContent"
        >
        </div>

        <div v-if="!canRead" class="absolute inset-0 z-10 flex items-center justify-center bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent">
          <div class="text-center p-8 border border-yellow-500/30 bg-black/50 backdrop-blur-xl rounded-2xl shadow-2xl max-w-sm">
            <div class="text-5xl mb-4">🔒</div>
            <h3 class="text-xl font-bold text-white mb-2">本篇文章仅限会员阅读</h3>
            <p class="text-gray-400 mb-6 text-sm">解锁深度技术内容，获取源码访问权限。</p>
            <NlButton block variant="primary" @click="alert('请点击右上角登录')">
              立即登录解锁
            </NlButton>
          </div>
        </div>
      </div>

      <CommentSection v-if="canRead" :post-id="post.id" />

    </article>
  </div>
</template>