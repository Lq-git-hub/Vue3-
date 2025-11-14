import httpInstance from '@/utils/http'

// 商品数据
export function getCategoryAPI() {
  return httpInstance({
    url: '/home/category/head'
  })
}


