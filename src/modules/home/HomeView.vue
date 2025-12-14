<script setup lang="ts">
import { onMounted } from 'vue'
import NebulaScene from './components/NebulaScene.vue'
import AbyssOverlay from '../../shared/ui/AbyssOverlay.vue'
import MagneticButton from '../../shared/ui/MagneticButton.vue'
import { useThemeStore } from '../../stores/theme'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
const themeStore = useThemeStore()

// 👇👇👇【配置中心】👇👇👇
const MY_CONFIG = {
  github: 'https://github.com/your-username',
  email: 'mailto:your-email@example.com',
  authorName: '奶龙大王',
  authorDesc: 'Full Stack Dev. 正在构建数字宇宙。'
}

// 🍱 Bento Grid 数据源
// span: 'md:col-span-2' 代表这个格子占 2 列宽
// row: 'md:row-span-2' 代表这个格子占 2 行高
const bentoItems = [
  {
    id: 1,
    type: 'blog',
    title: 'Vue 3 + WebGL 沉浸式体验',
    desc: '揭秘 TresJS 的魔法，从零打造 3D 着陆页。',
    tag: 'TECH',
    date: 'Mar 15',
    link: '/blog/vue-webgl',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop',
    span: 'md:col-span-2 md:row-span-2', // 大格子
    textColor: 'text-white'
  },
  {
    id: 2,
    type: 'lab',
    title: '粒子风暴实验',
    desc: '10万个粒子的 GPU 渲染测试。',
    tag: 'LAB',
    date: 'Exp #042',
    link: '/lab/particles',
    image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop',
    span: 'md:col-span-1 md:row-span-1', // 小格子
    textColor: 'text-white'
  },
  {
    id: 3,
    type: 'profile',
    title: 'GitHub',
    desc: '查看我的开源仓库',
    tag: 'SOCIAL',
    link: MY_CONFIG.github,
    icon: 'i-carbon-logo-github',
    span: 'md:col-span-1 md:row-span-1',
    bgColor: 'bg-gray-900'
  },
  {
    id: 4,
    type: 'blog',
    title: '致第114514位读者',
    desc: '如果你看到这封信，说明你被选中了。',
    tag: 'GLITCH',
    date: 'Jan 01',
    link: '/blog/letter',
    // 纯色背景示例，不一定要图
    bgColor: 'bg-gradient-to-br from-purple-900 to-black',
    span: 'md:col-span-1 md:row-span-1',
    textColor: 'text-purple-200'
  },
  {
    id: 5,
    type: 'lab',
    title: '赛博朋克 UI 组件库',
    desc: '一套基于各种故障艺术的 Vue 组件系统。',
    tag: 'DESIGN',
    date: 'New',
    link: '/lab/cyber-ui',
    image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2070&auto=format&fit=crop',
    span: 'md:col-span-2 md:row-span-1', // 宽格子
    textColor: 'text-cyan-100'
  }
]

onMounted(() => {
  gsap.from('.hero-element', { y: 50, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.2, delay: 0.2 })

  // Bento 卡片入场动画
  gsap.from('.bento-card', {
    scrollTrigger: { trigger: '.bento-grid', start: 'top 80%' },
    y: 100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.1,
    ease: 'power2.out'
  })
})

const selfDestruct = () => {
  if(!confirm('⚠️ 警告：这将在7天后永久删除所有内容。\n确定要激活自毁协议吗？')) return
  alert('🔥 自毁协议已激活\n倒计时：6天23小时59分59秒')
}
</script>

<template>
  <div class="relative w-full min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors duration-700 font-sans selection:bg-[var(--accent-color)] selection:text-white">

    <AbyssOverlay v-if="themeStore.currentTheme === 'abyss'" />

    <div class="fixed inset-0 z-0">
      <NebulaScene v-if="themeStore.currentTheme !== 'abyss'" />
      <div v-else class="w-full h-full bg-black"></div>
    </div>

    <div class="fixed inset-0 z-10 pointer-events-none bg-gradient-to-b from-[var(--bg-primary)]/80 via-transparent to-[var(--bg-primary)]"></div>

    <div class="relative z-20 container mx-auto px-6 md:px-12">

      <section class="min-h-[80vh] flex flex-col justify-center py-20 relative">

        <div class="hero-element mb-6 flex items-center gap-2">
           <span class="w-2 h-2 rounded-full bg-[var(--accent-color)] animate-ping"></span>
           <span class="uppercase tracking-[0.3em] text-xs font-bold opacity-60">
             {{ themeStore.currentTheme === 'abyss' ? 'System Failure' : 'Online Status: Active' }}
           </span>
        </div>

        <h1 class="hero-element text-6xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tighter mb-8">
          <span v-if="themeStore.currentTheme === 'abyss'" class="glitch-text text-red-600" data-text="永生">永生</span>
          <span v-else>NAILONG</span>
          <br>
          <span v-if="themeStore.currentTheme === 'abyss'" class="text-4xl md:text-6xl text-gray-800 font-serif italic">Abyss v0.666</span>
          <span v-else class="text-transparent bg-clip-text bg-gradient-to-r from-[var(--text-primary)] to-[var(--text-secondary)] opacity-80">
            PLATFORM
          </span>
        </h1>

        <p class="hero-element text-xl md:text-2xl text-[var(--text-secondary)] max-w-2xl font-light leading-relaxed mb-12">
          {{ themeStore.currentTheme === 'abyss'
             ? '有些代码写出来就是为了被诅咒的。'
             : '探索无限可能的数字宇宙，记录思维的每一个火花。' }}
        </p>

        <div class="hero-element flex flex-wrap gap-6 items-center justify-center md:justify-start">
          <router-link to="/lab" class="no-underline">
            <MagneticButton customClass="bg-gradient-to-r from-orange-500 to-yellow-500 text-white shadow-xl shadow-orange-500/30">
               🚀 启动实验室
            </MagneticButton>
          </router-link>

          <router-link to="/cms/write" class="no-underline">
            <MagneticButton customClass="bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-xl shadow-emerald-500/30">
               ✍️ 写博客
            </MagneticButton>
          </router-link>

          <router-link to="/blog" class="no-underline">
            <MagneticButton customClass="bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xl shadow-blue-500/30">
               📖 读博客
            </MagneticButton>
          </router-link>

          <div v-if="themeStore.currentTheme === 'abyss'" @click="selfDestruct">
             <MagneticButton customClass="bg-black border border-red-900 text-red-600 hover:bg-red-950 shadow-xl shadow-red-900/30">
               🔥 自毁
             </MagneticButton>
          </div>
        </div>
      </section>

      <section class="py-24 border-t border-[var(--border-color)]">
        <div class="flex justify-between items-end mb-12">
          <h2 class="text-4xl font-bold">Latest <span class="text-[var(--accent-color)]">Drops</span></h2>
          <router-link to="/blog" class="text-sm font-bold hover:text-[var(--accent-color)] transition-colors no-underline">查看归档 →</router-link>
        </div>

        <div class="bento-grid grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">

          <router-link
            v-for="item in bentoItems"
            :key="item.id"
            :to="item.link"
            :class="[
              'bento-card group relative overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl no-underline',
              item.span, // 应用 grid-span 类
              // 动态主题适配：深渊模式是直角，其他是圆角
              themeStore.currentTheme === 'abyss' ? 'border border-red-900 rounded-none' : 'rounded-[2rem] border border-[var(--border-color)]',
              item.bgColor || 'bg-[var(--bg-secondary)]'
            ]"
          >
            <div v-if="item.image" class="absolute inset-0 overflow-hidden">
              <img :src="item.image" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40">
              <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
            </div>

            <div v-if="item.icon" class="absolute right-4 top-4 text-8xl opacity-10 rotate-12 group-hover:rotate-0 group-hover:opacity-20 transition-all">
              <div :class="item.icon"></div>
            </div>

            <div class="absolute inset-0 p-8 flex flex-col justify-end z-10">
              <div class="flex justify-between items-start mb-auto">
                <span class="px-3 py-1 text-xs font-bold tracking-widest uppercase bg-white/10 backdrop-blur rounded-full text-white/90">
                  {{ item.tag }}
                </span>
                <div class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur">
                  <div class="i-carbon-arrow-up-right text-white text-sm"></div>
                </div>
              </div>

              <h3 :class="['text-2xl font-bold mb-2 leading-tight', item.textColor || 'text-[var(--text-primary)]']">
                {{ item.title }}
              </h3>
              <p :class="['text-sm font-medium line-clamp-2', item.textColor ? 'opacity-80' : 'text-[var(--text-secondary)]']">
                {{ item.desc }}
              </p>
            </div>

            <div class="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
          </router-link>

        </div>
      </section>

      <footer class="py-12 text-center text-[var(--text-secondary)] text-sm opacity-50 flex flex-col gap-2">
        <span>© 2024 {{ MY_CONFIG.authorName }}. All rights reserved.</span>
        <span class="text-xs">Built with Vue 3 + Vite + TresJS</span>
      </footer>

    </div>
  </div>
</template>

<style scoped>
/* 深渊模式特殊样式覆盖 */
.theme-abyss .bento-card {
  border-color: #450a0a;
  background: black;
}
.theme-abyss .bento-card:hover {
  border-color: red;
  box-shadow: 0 0 20px rgba(255, 0, 0, 0.3);
}
</style>