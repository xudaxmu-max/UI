import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

// 1. 引入 UnoCSS
import 'virtual:uno.css'
// 2. 引入我们定义的全局样式 (包含 CSS 变量)
import './style.css' 

import App from './App.vue'
import router from './router'
import Tres from '@tresjs/core'

const app = createApp(App)
const pinia = createPinia()

// 安装插件
pinia.use(piniaPluginPersistedstate)

// 3. 必须先安装 Pinia 和 Router，再挂载 App
app.use(pinia)
app.use(router)
app.use(Tres)

app.mount('#app')