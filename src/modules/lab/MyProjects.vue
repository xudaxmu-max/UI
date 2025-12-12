<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../../core/supabase'
import { useUserStore } from '../../stores/user'
import NlButton from '../../shared/ui/NlButton.vue'

const projects = ref<any[]>([])
const loading = ref(true)
const router = useRouter()
const userStore = useUserStore()

// 1. 获取项目列表
const fetchProjects = async () => {
  if (!userStore.user) return
  
  try {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false }) // 按时间倒序

    if (error) throw error
    projects.value = data
  } catch (e: any) {
    alert('获取失败：' + e.message)
  } finally {
    loading.value = false
  }
}

// 2. 删除项目
const deleteProject = async (id: string) => {
  if (!confirm('确定要删除这个项目吗？')) return
  
  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (!error) {
    // 从本地列表中移除
    projects.value = projects.value.filter(p => p.id !== id)
  }
}

// 3. 打开项目 (跳转回实验室，并带上项目ID)
const openProject = (id: string) => {
  router.push(`/lab?id=${id}`)
}

onMounted(() => {
  fetchProjects()
})
</script>

<template>
  <div class="min-h-screen bg-slate-950 pt-24 px-4">
    <div class="max-w-4xl mx-auto">
      
      <div class="flex items-center justify-between mb-8">
        <h1 class="text-3xl font-bold text-white flex items-center gap-3">
          <div class="i-carbon-folder text-cyan-400" />
          我的云端项目
        </h1>
        <router-link to="/lab">
          <NlButton variant="outline">
            <div class="i-carbon-add mr-2" />
            新建项目
          </NlButton>
        </router-link>
      </div>

      <div v-if="loading" class="text-gray-400 text-center py-10">
        正在从云端下载数据...
      </div>

      <div v-else-if="projects.length === 0" class="text-center py-20 bg-white/5 rounded-2xl border border-white/10">
        <div class="text-6xl mb-4">📦</div>
        <p class="text-gray-400 mb-6">你的仓库是空的</p>
        <router-link to="/lab">
          <NlButton variant="primary">去写点代码</NlButton>
        </router-link>
      </div>

      <div v-else class="grid gap-4">
        <div 
          v-for="p in projects" 
          :key="p.id"
          class="bg-slate-900 border border-white/10 p-6 rounded-xl flex items-center justify-between hover:border-cyan-500/50 transition-colors group"
        >
          <div>
            <h3 class="text-xl font-bold text-gray-200 mb-1 group-hover:text-cyan-400 transition-colors">
              {{ p.title }}
            </h3>
            <p class="text-xs text-gray-500 font-mono">
              ID: {{ p.id }} · {{ new Date(p.created_at).toLocaleString() }}
            </p>
          </div>

          <div class="flex gap-3">
            <NlButton size="sm" variant="secondary" @click="openProject(p.id)">
              打开
            </NlButton>
            <button 
              class="p-2 text-gray-500 hover:text-red-500 transition-colors"
              @click="deleteProject(p.id)"
            >
              <div class="i-carbon-trash-can text-lg" />
            </button>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>