import { createClient } from '@supabase/supabase-js'

// 从环境变量里读取配置
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// 检查是否配置了 Key (防止你忘填)
if (!supabaseUrl || !supabaseKey) {
  console.error('⚠️ Supabase 环境变量未配置！请检查 .env 文件。')
}

// 创建并导出客户端
export const supabase = createClient(supabaseUrl, supabaseKey)