// 购物车模块
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cartList = ref([])   // 购物车商品列表
  const addCart = (goods) => {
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
  // 购物车商品选中状态
  const singleCheck = (skuId, selected) => {
    const item = cartList.value.find((item) => { return item.skuId === skuId })
    if (item) {
      item.selected = selected
    }
  }
  // 删除购物车商品
  const delCart = (skuId) => {
    cartList.value = cartList.value.filter((item) => { return item.skuId !== skuId })
  }
  // 购物车商品数量
  const cartCount = computed(() => { return cartList.value.reduce((a, c) => a + c.count, 0) })
  return {
    cartList,
    addCart,
    delCart,
    cartCount,
    singleCheck
  }
}, {
  persist: true,
})