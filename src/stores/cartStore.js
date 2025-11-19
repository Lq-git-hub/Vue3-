// 购物车模块
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { computed } from 'vue'
import { useUserStore } from '@/stores/userStore'
import { insertCartAPI, findNewCartListAPI, delCartAPI } from '@/api/cart'

export const useCartStore = defineStore('cart', () => {
  const cartList = ref([])   // 购物车商品列表
  const addCart = async (goods) => {
    const userStore = useUserStore()
    if (userStore.userInfo.token) {
      // 1.加入购物车
      await insertCartAPI({ skuId: goods.skuId, count: goods.count })
      // 2.更新购物车列表
      findNewCartListAPI().then(res => {
        cartList.value = res.result || []
      })
    } else {
      // 1.判断购物车中是否有该商品
      const item = cartList.value.find((item) => { return item.skuId === goods.skuId })
      if (item) {
        // 2.如果有,则更新数量
        item.count += goods.count
      } else {
        // 3.如果没有,则添加到购物车
        cartList.value.push(goods)
      }
    }
  }

  // 购物车商品选中状态
  const singleCheck = (skuId, selected) => {
    const item = cartList.value.find((item) => { return item.skuId === skuId })
    if (item) {
      item.selected = selected
    }
  }
  // 是否全选计算属性
  const isAll = computed(() => cartList.value.every((item) => item.selected))
  // 全选功能action
  const allCheck = (selected) => {
    // 把cartList中的每一项的selected都设置为当前的全选框状态
    cartList.value.forEach(item => item.selected = selected)
  }
  // 3. 已选择数量
  const selectedCount = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count, 0))
  // 4. 已选择商品价钱合计
  const selectedPrice = computed(() => cartList.value.filter(item => item.selected).reduce((a, c) => a + c.count * c.price, 0))
  // 删除购物车商品
  const delCart = async (skuId) => {
    const userStore = useUserStore()
    if (userStore.userInfo.token) {
      // 1.接口删除购物车商品
      await delCartAPI([skuId])
      // 2.更新购物车列表
      findNewCartListAPI().then(res => {
        cartList.value = res.result || []
      })
    }
    else {
      // 未登录时删除购物车商品
      cartList.value = cartList.value.filter((item) => { return item.skuId !== skuId })
    }
  }
  // 退出登录清空购物车
  const clearCart = () => {
    cartList.value = []
  }
  // 购物车商品数量
  const cartCount = computed(() => { return cartList.value.reduce((a, c) => a + c.count, 0) })
  return {
    cartList,
    addCart,
    delCart,
    cartCount,
    singleCheck,
    allCheck,
    isAll,
    selectedCount,
    selectedPrice,
    clearCart
  }
}, {
  persist: true,
})