<script setup lang="ts">
import { shallowRef, computed, watchEffect, onMounted, onUnmounted } from 'vue'
import { TresCanvas } from '@tresjs/core'
import { Stars, MouseParallax } from '@tresjs/cientos'
import * as THREE from 'three'
import { useThemeStore } from '../../../stores/theme'

const themeStore = useThemeStore()

const particlesCount = 4000 // 增加粒子数量
const positions = new Float32Array(particlesCount * 3)
const colors = new Float32Array(particlesCount * 3)

// 🎨 动态颜色配置
const themeColors = computed(() => {
  if (themeStore.currentTheme === 'ink') {
    return { inside: new THREE.Color('#1a1a1a'), outside: new THREE.Color('#be123c') } 
  } else if (themeStore.currentTheme === 'vangogh') {
    return { inside: new THREE.Color('#ffcc00'), outside: new THREE.Color('#1d4ed8') } 
  } else if (themeStore.currentTheme === 'nailong') {
    return { inside: new THREE.Color('#FFD93D'), outside: new THREE.Color('#FF6B6B') }
  } else if (themeStore.currentTheme === 'galaxy') {
    // 🌌 银河配色：内部青色，外部紫色，混杂彩色
    return { inside: new THREE.Color('#00f2fe'), outside: new THREE.Color('#ff00cc') }
  }
  // 默认赛博朋克
  return { inside: new THREE.Color('#00f0ff'), outside: new THREE.Color('#ff00ff') }
})

const generateGalaxy = () => {
  for (let i = 0; i < particlesCount; i++) {
    const i3 = i * 3
    const radius = Math.random() * 6
    const spinAngle = radius * 1.2
    const branchAngle = (i % 3) / 3 * Math.PI * 2

    const x = Math.cos(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * 0.5
    const y = (Math.random() - 0.5) * (radius * 0.2)
    const z = Math.sin(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * 0.5

    positions[i3] = x
    positions[i3 + 1] = y
    positions[i3 + 2] = z

    // 颜色混合逻辑
    const colorInside = themeColors.value.inside
    const colorOutside = themeColors.value.outside
    
    // 如果是银河主题，随机混入一些白色或亮色粒子，模拟繁星
    if (themeStore.currentTheme === 'galaxy' && Math.random() < 0.2) {
      colors[i3] = 1
      colors[i3 + 1] = 1
      colors[i3 + 2] = 1
    } else {
      const mixedColor = colorInside.clone().lerp(colorOutside, radius / 6)
      colors[i3] = mixedColor.r
      colors[i3 + 1] = mixedColor.g
      colors[i3 + 2] = mixedColor.b
    }
  }
}

watchEffect(() => {
  generateGalaxy()
})

// 动画循环
const pointsRef = shallowRef()
let animationId: number = 0

const animate = () => {
  if (pointsRef.value) {
    const time = Date.now() * 0.001
    pointsRef.value.rotation.y += 0.001 // 缓慢旋转
    pointsRef.value.position.y = Math.sin(time * 0.5) * 0.1
  }
  animationId = requestAnimationFrame(animate)
}

onMounted(() => {
  animate()
})

onUnmounted(() => {
  cancelAnimationFrame(animationId)
})
</script>

<template>
  <TresCanvas alpha style="width: 100%; height: 100%;">
    <TresPerspectiveCamera :position="[0, 2, 8]" :fov="45" :look-at="[0, 0, 0]" />
    <MouseParallax :factor="1.0" :ease="3" />
    <TresPoints ref="pointsRef">
      <TresBufferGeometry :position="[positions, 3]" :color="[colors, 3]" />
      <TresPointsMaterial :size="0.04" :vertex-colors="true" :size-attenuation="true" :transparent="true" :opacity="0.9" :blending="THREE.AdditiveBlending" :depth-write="false" />
    </TresPoints>
    <Stars :radius="60" :count="themeStore.currentTheme === 'galaxy' ? 2000 : 800" :size="0.3" :size-attenuation="true" />
  </TresCanvas>
</template>