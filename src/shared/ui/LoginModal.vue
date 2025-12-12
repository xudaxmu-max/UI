<script setup lang="ts">
import { useUserStore } from '../../stores/user'
import NlButton from './NlButton.vue'

defineProps<{
  show: boolean
}>()

const emit = defineEmits(['close'])
const userStore = useUserStore()

const handleLogin = async () => {
  try {
    // 调用我们之前写的 Pinia 登录动作
    await userStore.loginWithGithub()
  } catch (e: any) {
    alert('登录出错：' + e.message)
  }
}
</script>

<template>
  <Teleport to="body">
    <div 
      v-if="show" 
      class="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-sm"
      @click.self="emit('close')"
    >
      <transition 
        enter-active-class="transition ease-out duration-300"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition ease-in duration-200"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div class="bg-slate-900 border border-cyan-500/30 p-8 rounded-2xl w-full max-w-md shadow-[0_0_50px_rgba(6,182,212,0.2)] relative overflow-hidden m-4">
          
          <div class="absolute -top-10 -right-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"></div>
          <div class="absolute -bottom-10 -left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"></div>

          <div class="relative z-10 text-center">
            <div class="text-4xl mb-4">🔐</div>
            <h2 class="text-2xl font-bold text-white mb-2">身份认证</h2>
            <p class="text-gray-400 mb-8 text-sm">连接到 Nailong Platform 以保存你的代码</p>

            <div class="space-y-4">
              <NlButton block variant="primary" @click="handleLogin">
                <div class="i-carbon-logo-github mr-2 text-xl"></div>
                使用 GitHub 登录
              </NlButton>
              
              <div class="text-xs text-gray-500 mt-4">
                登录即代表同意 <span class="text-cyan-400 cursor-pointer hover:underline">用户协议</span>
              </div>
            </div>
          </div>

          <button class="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors" @click="emit('close')">
            <div class="i-carbon-close text-xl"></div>
          </button>
        </div>
      </transition>
    </div>
  </Teleport>
</template>