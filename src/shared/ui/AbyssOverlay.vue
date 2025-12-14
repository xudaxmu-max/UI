<script setup lang="ts">
import { onMounted, ref, onUnmounted } from 'vue'

// 🩸 生成血滴
const drips = ref<{ left: number, delay: number, duration: number }[]>([])
for(let i=0; i<15; i++) {
  drips.value.push({
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 5
  })
}

// 👁️ 生成漂浮眼球
const eyes = ref<{ x: number, y: number, scale: number }[]>([])
for(let i=0; i<6; i++) {
  eyes.value.push({ x: Math.random()*80, y: Math.random()*80, scale: 0.5 + Math.random() })
}

// 💸 灵魂债务计算
const debt = ref(1740.00)
let debtTimer: any
onMounted(() => {
  debtTimer = setInterval(() => {
    debt.value += 0.01
  }, 100)
  
  // 眼球跟随鼠标
  window.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth
    const y = e.clientY / window.innerHeight
    eyes.value.forEach((eye, i) => {
      eye.x += (x * 100 - eye.x) * 0.05
      eye.y += (y * 100 - eye.y) * 0.05
    })
  })
})

onUnmounted(() => clearInterval(debtTimer))
</script>

<template>
  <div class="fixed inset-0 pointer-events-none z-50 overflow-hidden font-serif">
    
    <div 
      v-for="(drip, i) in drips" :key="`drip-${i}`"
      class="absolute top-[-100px] w-[2px] bg-gradient-to-b from-transparent via-[#8b0000] to-[red]"
      :style="{
        left: drip.left + '%',
        height: '100px',
        animation: `bloodDrip ${drip.duration}s linear infinite`,
        animationDelay: `${drip.delay}s`
      }"
    ></div>

    <div 
      v-for="(eye, i) in eyes" :key="`eye-${i}`"
      class="absolute text-4xl opacity-30 transition-transform duration-700 ease-out"
      :style="{
        left: eye.x + '%',
        top: eye.y + '%',
        transform: `scale(${eye.scale})`
      }"
    >
      👁️
    </div>

    <div class="fixed bottom-4 right-4 bg-black border border-red-900 p-4 text-red-600 font-mono text-xs z-50 pointer-events-auto hover:bg-red-950 transition-colors cursor-help">
      <div>SOUL_DEBT_COUNTER</div>
      <div class="text-2xl font-bold mt-1 animate-pulse">¥ {{ debt.toFixed(2) }}</div>
      <div class="text-[10px] text-gray-600 mt-1">灵魂汇率持续下跌中...</div>
    </div>

    <div class="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
  </div>
</template>

<style scoped>
@keyframes bloodDrip {
  0% { transform: translateY(0); opacity: 0; }
  20% { opacity: 1; }
  100% { transform: translateY(120vh); opacity: 0; }
}
</style>