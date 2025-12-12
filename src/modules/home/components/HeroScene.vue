<script setup lang="ts">
import { shallowRef, onMounted, onUnmounted, computed } from 'vue'
import { TresCanvas } from '@tresjs/core'
import { Stars, MouseParallax } from '@tresjs/cientos'
import { useThemeStore } from '../../../stores/theme'

const themeStore = useThemeStore()

// 1. 判断当前是否为梵高模式
const isVangogh = computed(() => themeStore.currentTheme === 'vangogh')
const isInk = computed(() => themeStore.currentTheme === 'ink')

// 2. 动态配色逻辑
const bgColor = computed(() => {
  if (isVangogh.value) return '#0b1026' // 星夜深蓝
  if (isInk.value) return '#fdfbf7'     // 宣纸白
  return '#050508'                      // 赛博黑
})

const primaryColor = computed(() => {
  if (isVangogh.value) return '#ffcc00' // 金色线条
  if (isInk.value) return '#1a1a1a'     // 墨色
  return '#00f0ff'                      // 霓虹青
})

const lightColor = computed(() => {
  if (isVangogh.value) return '#f59e0b' // 暖橙光
  if (isInk.value) return '#be123c'     // 印泥红
  return '#ff00ff'                      // 洋红
})

const starColor = computed(() => {
  if (isVangogh.value) return '#ffeb3b' // 亮黄星光
  if (isInk.value) return '#94a3b8'     // 灰墨点
  return '#ffffff'                      // 白星
})

// 动画逻辑
const sphereRef = shallowRef()
let animationId: number = 0
const animate = () => {
  if (sphereRef.value) {
    // 梵高模式下转得稍微快一点，模拟流动的星云感
    const speed = isVangogh.value ? 0.008 : 0.005
    sphereRef.value.rotation.y += speed
    sphereRef.value.rotation.z += 0.002
  }
  animationId = requestAnimationFrame(animate)
}
onMounted(() => animate())
onUnmounted(() => cancelAnimationFrame(animationId))
</script>

<template>
  <TresCanvas 
    :clear-color="bgColor" 
    style="width: 100%; height: 100%; display: block;"
  >
    <TresPerspectiveCamera :position="[0, 0, 10]" :fov="45" :look-at="[0, 0, 0]" />
    <MouseParallax :factor="0.5" />

    <Stars 
      :radius="100" 
      :depth="50" 
      :count="isVangogh ? 8000 : 5000" 
      :size="isVangogh ? 1.5 : (isInk ? 0.3 : 0.5)" 
      :color="starColor"
      :size-attenuation="true" 
    />

    <TresMesh ref="sphereRef" :position="[0, 0, 0]">
      <TresIcosahedronGeometry :args="[2, 1]" /> 
      <TresMeshBasicMaterial 
        :color="primaryColor" 
        wireframe 
        :transparent="true"
        :opacity="isInk ? 0.6 : 1"
      />
    </TresMesh>

    <TresAmbientLight :intensity="0.5" />
    <TresDirectionalLight :position="[10, 10, 10]" :intensity="2" :color="lightColor" />
  </TresCanvas>
</template>