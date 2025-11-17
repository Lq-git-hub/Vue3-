// 购物车模块
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cartList = ref([])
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
  return {
    cartList,
    addCart
  }
}, {
  persist: true,
})