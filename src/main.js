import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
//引入初始化样式文件
import '@/styles/common.scss'

// 引入懒加载插件
import { lazyPlugin } from '@/directives'
// 引入组件插件
import { componentPlugin } from '@/components'
// 引入pinia插件
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

const app = createApp(App)

app.use(pinia)
app.use(router)
// 安装懒加载插件
app.use(lazyPlugin)
// 安装组件插件
app.use(componentPlugin)

app.mount('#app')

