import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/styles/main.css'
// highlight.js 代码高亮主题（简洁技术风）
import 'highlight.js/styles/github.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
