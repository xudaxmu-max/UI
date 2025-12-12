<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '../../core/supabase'
import BentoPostCard from './components/BentoPostCard.vue'
import Skeleton from '../../shared/ui/Skeleton.vue' // 👈 改动1：引入骨架屏

interface Post {
  id: string
  title: string
  description: string
  cover: string
  created_at: string
  is_premium: boolean
  size?: 'large' | 'wide' | 'tall' | 'normal'
}

const posts = ref<Post[]>([])
const loading = ref(true)

const layoutPattern = ['large', 'normal', 'normal', 'wide', 'tall', 'normal', 'normal']

const fetchPosts = async () => {
  try {
    const { data, error } = await supabase
      .from('posts')
      .select('id, title, description, cover, created_at, is_premium')
      .order('created_at', { ascending: false })

    if (error) throw error
    
    posts.value = (data || []).map((post, index) => ({
      ...post,
      size: layoutPattern[index % layoutPattern.length] as any
    }))

  } catch (e: any) {
    console.error(e)
  } finally {
    // 延迟 800ms 仅仅是为了让你看清骨架屏效果，实际生产环境可以去掉 setTimeout
    setTimeout(() => {
        loading.value = false
    }, 800)
  }
}

onMounted(() => {
  fetchPosts()
})
</script>

<template>
  <div class="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] pt-24 px-4 pb-20 selection:bg-[var(--accent-color)]/30 transition-colors duration-500">
    <div class="max-w-7xl mx-auto">
      
      <header class="mb-16 relative">
        <div class="absolute -top-10 -left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div class="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <h1 class="relative text-6xl md:text-8xl font-black tracking-tighter mb-4 flex flex-col md:block">
          <span class="text-[var(--text-primary)] opacity-90">INSIGHTS</span>
          <span class="text-[var(--accent-color)] text-2xl md:ml-4 align-top font-mono tracking-widest opacity-80">/// BLOG</span>
        </h1>
        
        <p class="text-[var(--text-secondary)] text-lg max-w-xl border-l-2 border-[var(--accent-color)] pl-6 ml-2">
          探索技术边界，记录全栈之路。这里是思维的碎片与代码的诗篇。
        </p>

        <div class="absolute bottom-0 right-0 hidden md:block">
           <router-link to="/cms/write" class="group flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
              <span class="text-xs font-bold tracking-widest uppercase">Start Writing</span>
              <div class="w-10 h-10 rounded-full border border-[var(--border-color)] flex items-center justify-center group-hover:bg-[var(--text-primary)] group-hover:text-[var(--bg-primary)] transition-all">
                <div class="i-carbon-pen" />
              </div>
           </router-link>
        </div>
      </header>

      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[240px]">
        <div class="md:col-span-2 md:row-span-2">
           <Skeleton height="100%" border-radius="var(--card-radius)" />
        </div>
        <div class="md:col-span-1 md:row-span-1" v-for="i in 2" :key="i">
           <Skeleton height="100%" border-radius="var(--card-radius)" />
        </div>
        <div class="md:col-span-2 md:row-span-1">
            <Skeleton height="100%" border-radius="var(--card-radius)" />
        </div>
      </div>

      <div v-else-if="posts.length === 0" class="py-20 text-center border-2 border-dashed border-[var(--border-color)] rounded-[var(--card-radius)]">
        <div class="text-6xl mb-4 opacity-50">🌑</div>
        <p class="text-[var(--text-secondary)]">这片宇宙暂时还是空的</p>
        <router-link to="/cms/write" class="inline-block mt-4 text-[var(--accent-color)] hover:underline font-bold">
          去发布第一篇文章 ->
        </router-link>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[240px]">
        <BentoPostCard 
          v-for="(post, index) in posts" 
          :key="post.id" 
          :post="post"
          :index="index"
          :size="post.size"
        />
      </div>

      <div v-if="posts.length > 0" class="mt-16 text-center">
        <div class="inline-flex items-center gap-2 text-xs font-mono text-[var(--text-secondary)] uppercase tracking-widest opacity-60">
          <div class="w-2 h-2 bg-[var(--accent-color)] rounded-full animate-ping"></div>
          End of Transmission
        </div>
      </div>

    </div>
  </div>
</template>