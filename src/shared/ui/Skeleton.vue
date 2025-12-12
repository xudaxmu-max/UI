<script setup lang="ts">
defineProps<{
  width?: string
  height?: string
  borderRadius?: string
}>()
</script>

<template>
  <div 
    class="skeleton-loader relative overflow-hidden bg-[var(--bg-secondary)]"
    :style="{ 
      width: width || '100%', 
      height: height || '20px', 
      borderRadius: borderRadius || '8px' 
    }"
  >
    <div class="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-[var(--border-color)] to-transparent opacity-50"></div>
  </div>
</template>

<style scoped>
.animate-shimmer {
  animation: shimmer 1.5s infinite;
}
@keyframes shimmer {
  100% { transform: translateX(100%); }
}
</style>