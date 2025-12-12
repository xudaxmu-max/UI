<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { supabase } from '../../../core/supabase'
import { useUserStore } from '../../../stores/user'
import NlButton from '../../../shared/ui/NlButton.vue'

const props = defineProps<{ postId: string }>()

const userStore = useUserStore()
const comments = ref<any[]>([])
const newComment = ref('')
const submitting = ref(false)

const fetchComments = async () => {
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('post_id', props.postId)
    .order('created_at', { ascending: false })

  if (!error && data) {
    comments.value = data
  }
}

const submitComment = async () => {
  if (!newComment.value.trim()) return
  if (!userStore.user) {
    alert('请先登录后再评论！')
    return
  }

  submitting.value = true
  try {
    const { error } = await supabase.from('comments').insert({
      content: newComment.value,
      post_id: props.postId,
      user_id: userStore.user.id,
      user_name: userStore.user.user_metadata.full_name || userStore.user.email,
      user_avatar: userStore.user.user_metadata.avatar_url
    })

    if (error) throw error
    newComment.value = ''
    await fetchComments()
  } catch (e: any) {
    alert('评论失败：' + e.message)
  } finally {
    submitting.value = false
  }
}

const deleteComment = async (id: string) => {
  if (!confirm('确定删除这条评论吗？')) return
  const { error } = await supabase.from('comments').delete().eq('id', id)
  if (!error) {
    comments.value = comments.value.filter(c => c.id !== id)
  }
}

watch(() => props.postId, () => {
  fetchComments()
})

onMounted(() => {
  fetchComments()
})
</script>

<template>
  <div class="mt-16 border-t border-white/10 pt-10">
    <h3 class="text-2xl font-bold text-white mb-8 flex items-center gap-2">
      💬 评论 <span class="text-gray-500 text-lg">({{ comments.length }})</span>
    </h3>

    <div class="bg-slate-900 border border-white/10 rounded-xl p-4 mb-8">
      <div v-if="userStore.user">
        <textarea 
          v-model="newComment"
          rows="3"
          class="w-full bg-transparent text-gray-200 placeholder-gray-600 focus:outline-none resize-none"
          placeholder="写下你的想法..."
        ></textarea>
        <div class="flex justify-end mt-2">
          <NlButton size="sm" variant="primary" :loading="submitting" @click="submitComment">
            发布评论
          </NlButton>
        </div>
      </div>
      <div v-else class="text-center py-4 text-gray-500">
        请 <span class="text-cyan-400 cursor-pointer hover:underline" @click="alert('请点击右上角登录')">登录</span> 后参与讨论
      </div>
    </div>

    <div class="space-y-6">
      <div v-for="c in comments" :key="c.id" class="flex gap-4 group">
        <img 
          :src="c.user_avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + c.user_id" 
          class="w-10 h-10 rounded-full bg-slate-800"
        >
        <div class="flex-1">
          <div class="flex items-center justify-between mb-1">
            <span class="text-cyan-400 font-bold text-sm">{{ c.user_name || '神秘访客' }}</span>
            <span class="text-gray-600 text-xs">{{ new Date(c.created_at).toLocaleString() }}</span>
          </div>
          <p class="text-gray-300 text-sm leading-relaxed">{{ c.content }}</p>
          <button 
            v-if="userStore.user && userStore.user.id === c.user_id"
            class="text-red-500 text-xs mt-2 opacity-0 group-hover:opacity-100 transition-opacity hover:underline"
            @click="deleteComment(c.id)"
          >
            删除
          </button>
        </div>
      </div>
      <div v-if="comments.length === 0" class="text-center text-gray-600 py-4">
        还没有人评论，快来抢沙发！🛋️
      </div>
    </div>
  </div>
</template>