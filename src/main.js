import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
//引入初始化样式文件
import '@/styles/common.scss'

import { useIntersectionObserver } from '@vueuse/core'
const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

// 定义全局指令
// 图片懒加载 指令
app.directive('img-lazy', {
  mounted(el, binding) {
    //el 指令绑定的元素
    // binding.value 指令绑定的元素的属性值
    const { stop } = useIntersectionObserver(el, ([{ isIntersecting }]) => {
      // isIntersecting 元素是否进入了视口
      if (isIntersecting) {
        el.src = binding.value
        // 停止监听
        stop()
      }
    })
  }
})
