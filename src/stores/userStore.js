import { defineStore } from 'pinia'
import { loginAPI } from '@/api/user'
import { ref } from 'vue'
import { useCartStore } from '@/stores/cartStore'
import { mergeCartAPI, findNewCartListAPI } from '@/api/cart'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref({})
  const cartStore = useCartStore()
  // 登录成功后,将用户信息存储到user中
  const getUserInfo = async (data) => {
    const res = await loginAPI(data)
    userInfo.value = res.result
    // 合并购物车
    await mergeCartAPI(cartStore.cartList.map(item => ({
      skuId: item.skuId,
      selected: item.selected,
      count: item.count
    })))
    //   // // 获取合并后的购物车列表
    findNewCartListAPI().then(res => {
      cartStore.cartList.value = res.result || []
    })
  }

  // 退出登录,清空userInfo
  const logout = () => {
    userInfo.value = {}
    // 清空购物车
    cartStore.clearCart()
  }
  return {
    userInfo,
    getUserInfo,
    logout
  }
}, {
  persist: true,
})
