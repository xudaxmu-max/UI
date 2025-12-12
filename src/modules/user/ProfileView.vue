<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../../stores/user'
import NlButton from '../../shared/ui/NlButton.vue'

const userStore = useUserStore()
const router = useRouter()

// 如果没登录，踢回首页
if (!userStore.user) {
  router.push('/')
}

// 提取用户信息
const user = computed(() => userStore.user)
const avatar = computed(() => user.value?.user_metadata?.avatar_url || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Nailong')
const name = computed(() => user.value?.user_metadata?.full_name || user.value?.user_metadata?.user_name || '探索者')
const email = computed(() => user.value?.email)
const lastSignIn = computed(() => new Date(user.value?.last_sign_in_at || '').toLocaleString())
</script>

<template>
  <div class="min-h-screen bg-slate-950 pt-24 px-4 flex justify-center">
    
    <div class="w-full max-w-lg">
      
      <div class="h-32 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-t-2xl relative overflow-hidden">
        <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30"></div>
      </div>

      <div class="bg-slate-900 border border-white/10 border-t-0 rounded-b-2xl p-8 relative shadow-2xl">
        
        <div class="absolute -top-16 left-8 p-1 bg-slate-900 rounded-full">
          <img :src="avatar" class="w-28 h-28 rounded-full border-4 border-slate-900 bg-slate-800" alt="Avatar">
        </div>

        <div class="flex justify-end mb-4">
          <span class="px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full text-xs font-mono font-bold uppercase tracking-wider">
            PRO MEMBER
          </span>
        </div>

        <div class="mt-4 mb-8">
          <h1 class="text-3xl font-bold text-white mb-1">{{ name }}</h1>
          <p class="text-gray-400 font-mono text-sm">{{ email }}</p>
        </div>

        <div class="grid grid-cols-2 gap-4 mb-8">
          <div class="bg-white/5 p-4 rounded-xl border border-white/5">
            <div class="text-xs text-gray-500 mb-1">USER ID</div>
            <div class="text-gray-300 font-mono text-xs truncate" :title="user?.id">{{ user?.id }}</div>
          </div>
          <div class="bg-white/5 p-4 rounded-xl border border-white/5">
            <div class="text-xs text-gray-500 mb-1">LAST LOGIN</div>
            <div class="text-gray-300 font-mono text-xs">{{ lastSignIn }}</div>
          </div>
        </div>

        <div class="space-y-3">
          <NlButton block variant="primary" @click="router.push('/cms/write')">
            <div class="i-carbon-pen mr-2" />
            开始创作
          </NlButton>
          <NlButton block variant="outline" @click="router.push('/lab/projects')">
            <div class="i-carbon-folder mr-2" />
            管理我的项目
          </NlButton>
          
          <NlButton block variant="ghost" class="text-red-400 hover:text-red-300 hover:bg-red-500/10" @click="userStore.logout">
            <div class="i-carbon-logout mr-2" />
            退出登录
          </NlButton>
        </div>

      </div>
    </div>

  </div>
</template>