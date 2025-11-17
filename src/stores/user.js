import { defineStore } from 'pinia'
import { loginAPI } from '@/api/user'
import { ref } from 'vue'
export const useUserStore = defineStore('user', () => {
  const userInfo = ref({})
  // 登录成功后,将用户信息存储到user中
  const getUserInfo = async (data) => {
    const res = await loginAPI(data)
    userInfo.value = res.result
  }
  return { userInfo, getUserInfo }
}, {
  persist: true,
})
