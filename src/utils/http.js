import axios from 'axios'
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
import { useUserStore } from '@/stores/userStore'
import router from '@/router'

const httpInstance = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 50000
})

// axios请求拦截器
httpInstance.interceptors.request.use(config => {
  // 从store中获取token
  const token = useUserStore().userInfo.token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, e => Promise.reject(e))

// axios响应式拦截器
httpInstance.interceptors.response.use(res => res.data, e => {
  // 处理响应失败
  ElMessage({ type: 'error', message: e.response.data.message || '请求失败' })
  // 处理401错误
  if (e.response.status === 401) {
    // 清空token
    useUserStore().userInfo.token = ''
    // 跳转到登录页
    router.push('/login')
  }
  return Promise.reject(e)
})

export default httpInstance