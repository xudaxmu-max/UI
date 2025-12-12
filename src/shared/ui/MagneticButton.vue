<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'

const buttonRef = ref<HTMLElement | null>(null)
const textRef = ref<HTMLElement | null>(null)

onMounted(() => {
  const btn = buttonRef.value
  const text = textRef.value
  if (!btn || !text) return

  // GSAP 快速设置器 (高性能)
  const xTo = gsap.quickTo(btn, "x", { duration: 0.3, ease: "power3.out" })
  const yTo = gsap.quickTo(btn, "y", { duration: 0.3, ease: "power3.out" })
  const textXTo = gsap.quickTo(text, "x", { duration: 0.3, ease: "power3.out" })
  const textYTo = gsap.quickTo(text, "y", { duration: 0.3, ease: "power3.out" })

  // 鼠标移动监听
  const mouseMove = (e: MouseEvent) => {
    const { clientX, clientY } = e
    const { left, top, width, height } = btn.getBoundingClientRect()
    
    // 计算鼠标距离按钮中心的偏移量
    const x = clientX - (left + width / 2)
    const y = clientY - (top + height / 2)

    // 按钮移动 (幅度小)
    xTo(x * 0.3)
    yTo(y * 0.3)
    
    // 文字移动 (幅度稍大，产生视差)
    textXTo(x * 0.1)
    textYTo(y * 0.1)
  }

  // 鼠标离开监听 (回弹)
  const mouseLeave = () => {
    xTo(0)
    yTo(0)
    textXTo(0)
    textYTo(0)
  }

  btn.addEventListener("mousemove", mouseMove)
  btn.addEventListener("mouseleave", mouseLeave)
})
</script>

<template>
  <button 
    ref="buttonRef"
    class="relative px-8 py-4 rounded-full bg-[var(--accent-color)] text-[var(--bg-primary)] font-bold text-lg overflow-hidden transition-colors hover:bg-white"
  >
    <span ref="textRef" class="relative z-10 block">
      <slot>Button</slot>
    </span>
  </button>
</template>