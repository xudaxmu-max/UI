<script setup lang="ts">
import { computed } from 'vue'

// 定义按钮接收的属性
interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' // 按钮风格
  size?: 'sm' | 'md' | 'lg'                               // 按钮大小
  block?: boolean                                         // 是否占满一行
  loading?: boolean                                       // 是否加载中
}

// 设置默认值
const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  block: false,
  loading: false
})

// 基础样式 (所有按钮都有的)
const baseClasses = 'inline-flex items-center justify-center rounded-lg font-bold transition-all duration-300 focus:outline-none cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed'

// 风格样式映射 (UnoCSS 写法)
const variantClasses = {
  // 赛博霓虹风格
  primary: 'bg-cyan-500 hover:bg-cyan-400 text-black shadow-[0_0_15px_rgba(6,182,212,0.5)] hover:shadow-[0_0_25px_rgba(6,182,212,0.8)] border border-transparent',
  
  // 次要风格 (深紫色)
  secondary: 'bg-purple-600 hover:bg-purple-500 text-white shadow-[0_0_15px_rgba(147,51,234,0.3)] hover:shadow-[0_0_25px_rgba(147,51,234,0.6)] border border-transparent',
  
  // 描边风格
  outline: 'bg-transparent border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]',
  
  // 幽灵风格 (透明)
  ghost: 'bg-transparent hover:bg-white/10 text-gray-300 hover:text-white'
}

// 尺寸样式映射
const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-6 py-2.5 text-base',
  lg: 'px-8 py-3.5 text-lg'
}

// 计算最终的 class
const buttonClass = computed(() => {
  return [
    baseClasses,
    variantClasses[props.variant],
    sizeClasses[props.size],
    props.block ? 'w-full' : ''
  ].join(' ')
})
</script>

<template>
  <button :class="buttonClass" :disabled="loading">
    <div v-if="loading" class="i-carbon-circle-dash animate-spin mr-2 text-xl" />
    
    <slot />
  </button>
</template>