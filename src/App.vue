<script setup lang="ts">
import TheHeader from './layouts/TheHeader.vue'
import { useThemeStore } from './stores/theme'
import { onMounted } from 'vue'
import gsap from 'gsap' // 👈 改动1：引入 GSAP

const themeStore = useThemeStore()

onMounted(() => {
  themeStore.initialize()
})

// 👇 改动2：定义进入动画 (淡入 + 上浮)
const onEnter = (el: Element, done: () => void) => {
  gsap.fromTo(el, 
    { 
      opacity: 0, 
      y: 20, 
      scale: 0.99
    },
    { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      duration: 0.6, 
      ease: 'power3.out',
      onComplete: done 
    }
  )
}

// 👇 改动3：定义离开动画 (淡出 + 上浮)
const onLeave = (el: Element, done: () => void) => {
  gsap.to(el, {
    opacity: 0,
    y: -20,
    filter: 'blur(8px)',
    duration: 0.4,
    ease: 'power2.in',
    onComplete: done
  })
}
</script>

<template>
  <TheHeader />

  <router-view v-slot="{ Component }">
    <transition 
      :css="false" 
      mode="out-in" 
      @enter="onEnter" 
      @leave="onLeave"
    >
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<style>
/* 防止动画过程中出现滚动条抖动 */
body {
  overflow-x: hidden;
}
</style>