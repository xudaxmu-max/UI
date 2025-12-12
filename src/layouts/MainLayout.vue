<script setup lang="ts">
import TheHeader from './TheHeader.vue'
</script>

<template>
  <div class="min-h-screen bg-slate-950 text-gray-200 font-sans selection:bg-cyan-500/30">
    <TheHeader />

    <main class="pt-16 min-h-screen">
      <slot />
    </main>
    
  </div>
</template>