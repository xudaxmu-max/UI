<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'

defineProps<{
  customClass?: string
}>()

const buttonRef = ref<HTMLElement | null>(null)
const textRef = ref<HTMLElement | null>(null)
let ctx: gsap.Context

onMounted(() => {
  const btn = buttonRef.value
  const text = textRef.value
  if (!btn || !text) return

  ctx = gsap.context(() => {
    const mouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { left, top, width, height } = btn.getBoundingClientRect()
      const x = clientX - (left + width / 2)
      const y = clientY - (top + height / 2)

      gsap.to(btn, {
        x: x * 0.5,
        y: y * 0.5,
        rotation: x * 0.05,
        duration: 0.6,
        ease: "power2.out"
      })

      gsap.to(text, {
        x: x * 0.2,
        y: y * 0.2,
        duration: 0.6,
        ease: "power2.out"
      })
    }

    const mouseLeave = () => {
      gsap.to([btn, text], {
        x: 0,
        y: 0,
        rotation: 0,
        duration: 1,
        ease: "elastic.out(1, 0.4)" 
      })
    }

    btn.addEventListener("mousemove", mouseMove)
    btn.addEventListener("mouseleave", mouseLeave)
  }, buttonRef.value)
})

onUnmounted(() => {
  ctx?.revert()
})
</script>

<template>
  <button 
    ref="buttonRef"
    class="relative inline-flex items-center justify-center px-8 py-4 rounded-full font-bold text-lg transition-transform duration-300 will-change-transform z-10"
    :class="customClass || 'bg-white text-black'"
  >
    <span ref="textRef" class="relative block w-full flex items-center justify-center gap-2 pointer-events-none">
      <slot>Button</slot>
    </span>
    
    <div class="absolute inset-0 rounded-full bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
  </button>
</template>

<style scoped>
button {
  -webkit-font-smoothing: antialiased;
}
</style>