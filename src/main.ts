import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

// 👇👇👇 核心：这一行绝对不能少！少了它就是白屏/纯文字！ 👇👇👇
import 'virtual:uno.css' 
import './style.css' 

import App from './App.vue'
import router from './router'
import Tres from '@tresjs/core'
import { useThemeStore } from './stores/theme'

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(pinia)

// 初始化主题
const themeStore = useThemeStore()
themeStore.initialize()

app.use(router)
app.use(Tres)

app.mount('#app')