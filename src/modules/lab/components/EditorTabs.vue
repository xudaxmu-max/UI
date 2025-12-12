<script setup lang="ts">
import { useLabStore } from '../store'

const labStore = useLabStore()

// 定义三个标签的配置
const tabs = [
  { id: 'html', label: 'HTML', icon: 'i-carbon-code', activeColor: 'text-orange-500' },
  { id: 'css', label: 'CSS', icon: 'i-carbon-paint-brush', activeColor: 'text-blue-500' },
  { id: 'javascript', label: 'JS', icon: 'i-carbon-script', activeColor: 'text-yellow-500' }
]
</script>

<template>
  <div class="flex items-center bg-[var(--bg-secondary)] p-1 rounded-lg border border-[var(--border-color)] transition-colors duration-300">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      @click="labStore.activeTab = tab.id as any"
      class="flex items-center gap-2 px-4 py-1.5 rounded-md text-xs font-bold transition-all relative"
      :class="[
        labStore.activeTab === tab.id 
          ? 'bg-[var(--bg-primary)] shadow-sm text-[var(--text-primary)]' 
          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border-color)]'
      ]"
    >
      <div 
        :class="[tab.icon, labStore.activeTab === tab.id ? tab.activeColor : 'opacity-70']" 
      />
      {{ tab.label }}
    </button>
  </div>
</template>