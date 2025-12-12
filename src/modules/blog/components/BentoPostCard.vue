<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  post: any
  size?: 'large' | 'wide' | 'tall' | 'normal'
  index: number
}>()

// 1. 根据 size 计算 Grid 跨度 (响应式：手机端都是1x1，平板/电脑端才变大)
const gridClass = computed(() => {
  switch (props.size) {
    case 'large': return 'md:col-span-2 md:row-span-2' // 大方块 (占2x2)
    case 'wide': return 'md:col-span-2 md:row-span-1'  // 宽横幅 (占2x1)
    case 'tall': return 'md:col-span-1 md:row-span-2'  // 高竖条 (占1x2)
    default: return 'md:col-span-1 md:row-span-1'      // 普通块 (占1x1)
  }
})

// 2. 根据 size 决定封面图的布局方式
const imageClass = computed(() => {
  if (props.size === 'large') return 'h-full w-full absolute inset-0' // 大图全铺
  if (props.size === 'wide') return 'w-1/2 h-full absolute right-0 top-0 clip-slant' // 宽图放右边
  return 'h-48 w-full relative' // 普通图放上面
})
</script>

<template>
  <div 
    class="group relative overflow-hidden transition-all duration-500 cursor-pointer border hover:shadow-2xl"
    :class="[
      gridClass,
      // 👇 使用 CSS 变量适配主题颜色和圆角
      'bg-[var(--bg-secondary)] border-[var(--border-color)] rounded-[var(--card-radius)]'
    ]"
    :style="{ borderColor: 'transparent' }" 
    @click="$router.push(`/blog/${post.id}`)"
  >
    <div class="absolute inset-0 border-2 border-transparent transition-colors duration-300 group-hover:border-[var(--accent-color)]/50 rounded-[var(--card-radius)] z-20 pointer-events-none"></div>

    <div class="absolute inset-0 z-0 bg-gradient-to-br from-[var(--bg-secondary)] via-transparent to-[var(--bg-secondary)] transition-transform duration-700 group-hover:scale-105"></div>
    
    <div 
      :class="imageClass" 
      class="bg-cover bg-center transition-all duration-500 group-hover:opacity-80"
      :style="`background-image: url(${post.cover || 'https://source.unsplash.com/random/800x600?tech'}); opacity: 0.5;`"
    ></div>

    <div class="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-0 group-hover:animate-shine z-10" />

    <div 
      class="relative z-10 flex flex-col justify-end h-full p-6 transition-transform duration-300"
      :class="{ 'md:p-8': size === 'large', 'justify-center': size === 'wide' }"
    >
      <div class="mb-3 flex items-center gap-2">
        <span class="inline-block w-2 h-2 rounded-full bg-[var(--accent-color)] animate-pulse"></span>
        <span class="text-xs font-mono text-[var(--text-secondary)] tracking-wider uppercase opacity-80">
          {{ new Date(post.created_at).toLocaleDateString() }}
        </span>
      </div>

      <h2 
        class="font-bold leading-tight transition-colors group-hover:text-[var(--accent-color)]"
        :class="[
          size === 'large' ? 'text-3xl md:text-4xl' : 'text-xl',
          'text-[var(--text-primary)]'
        ]"
      >
        {{ post.title }}
      </h2>

      <p 
        v-if="size === 'large' || size === 'wide'"
        class="mt-3 text-sm line-clamp-2 max-w-lg text-[var(--text-secondary)]"
      >
        {{ post.description }}
      </p>

      <div class="mt-4 flex items-center justify-between">
        <div v-if="post.is_premium" class="flex items-center gap-1 text-xs font-bold text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded">
          <div class="i-carbon-locked" /> VIP
        </div>
        
        <div class="flex items-center text-sm font-bold opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 text-[var(--accent-color)] ml-auto">
          Read <div class="i-carbon-arrow-right ml-1" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* 宽卡片的斜切遮罩效果 */
.clip-slant {
  clip-path: polygon(15% 0, 100% 0, 100% 100%, 0% 100%);
}

@keyframes shine {
  0% { left: -100%; opacity: 0; }
  50% { opacity: 0.1; }
  100% { left: 200%; opacity: 0; }
}
.group-hover\:animate-shine:hover {
  animation: shine 0.75s;
}
</style>