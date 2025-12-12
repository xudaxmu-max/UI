<script setup lang="ts">
import { shallowRef, computed, watchEffect } from 'vue'
import { useRenderLoop } from '@tresjs/core'
import { Stars, MouseParallax } from '@tresjs/cientos'
import * as THREE from 'three'
import { useThemeStore } from '../../../stores/theme'

const themeStore = useThemeStore()

// 1. 粒子参数配置
const particlesCount = 3000
const positions = new Float32Array(particlesCount * 3)
const colors = new Float32Array(particlesCount * 3)

// 2. 根据主题定义颜色盘
const themeColors = computed(() => {
  if (themeStore.currentTheme === 'ink') {
    return { inside: new THREE.Color('#1a1a1a'), outside: new THREE.Color('#be123c') }
  } else if (themeStore.currentTheme === 'vangogh') {
    return { inside: new THREE.Color('#ffcc00'), outside: new THREE.Color('#1d4ed8') }
  } else if (themeStore.currentTheme === 'nailong') {
    // 🐲 奶龙配色：核心是明亮的黄色 -> 温暖的橙色
    return { inside: new THREE.Color('#FFD93D'), outside: new THREE.Color('#FF6B6B') }
  }
  return { inside: new THREE.Color('#00f0ff'), outside: new THREE.Color('#ff00ff') }
})

// 3. 生成星云形状
const generateGalaxy = () => {
  for (let i = 0; i < particlesCount; i++) {
    const i3 = i * 3
    // 随机半径
    const radius = Math.random() * 5
    // 螺旋角度 (制造旋涡感)
    const spinAngle = radius * 1.5
    // 随机分支角度 (3个分支)
    const branchAngle = (i % 3) / 3 * Math.PI * 2

    const x = Math.cos(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * 0.5
    const y = (Math.random() - 0.5) * (radius * 0.2) // 扁平化
    const z = Math.sin(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * 0.5

    positions[i3] = x
    positions[i3 + 1] = y
    positions[i3 + 2] = z

    // 混合颜色
    const colorInside = themeColors.value.inside
    const colorOutside = themeColors.value.outside
    const mixedColor = colorInside.clone().lerp(colorOutside, radius / 5)

    colors[i3] = mixedColor.r
    colors[i3 + 1] = mixedColor.g
    colors[i3 + 2] = mixedColor.b
  }
}

// 监听主题变化，重新生成颜色
watchEffect(() => {
  generateGalaxy()
})

// 4. 动画循环
const pointsRef = shallowRef()
const { onLoop } = useRenderLoop()

onLoop(({ elapsed }) => {
  if (pointsRef.value) {
    // 让整个星系缓慢旋转
    pointsRef.value.rotation.y = elapsed * 0.05
    // 呼吸感
    pointsRef.value.position.y = Math.sin(elapsed * 0.5) * 0.2
  }
})
</script>

<template>
  <TresCanvas alpha style="width: 100%; height: 100%;">
    <TresPerspectiveCamera :position="[0, 2, 8]" :fov="45" :look-at="[0, 0, 0]" />
    
    <MouseParallax :factor="1.5" :ease="3" />

    <TresPoints ref="pointsRef">
      <TresBufferGeometry 
        :position="[positions, 3]"
        :color="[colors, 3]" 
      />
      <TresPointsMaterial 
        :size="0.05" 
        :vertex-colors="true" 
        :size-attenuation="true" 
        :transparent="true"
        :opacity="0.8"
        :blending="THREE.AdditiveBlending"
        :depth-write="false"
      />
    </TresPoints>

    <Stars :radius="50" :count="1000" :size="0.2" :size-attenuation="true" />
  </TresCanvas>
</template>