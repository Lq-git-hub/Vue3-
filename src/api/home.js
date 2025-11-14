import httpInstance from '@/utils/http'

// 轮播图数据
export function getBannerAPI() {
  return httpInstance({
    url: '/home/banner'
  })
}

// 新鲜好物数据
export function findNewAPI() {
  return httpInstance({
    url: '/home/new'
  })
}

// 人气推荐数据
export function findHotAPI() {
  return httpInstance({
    url: '/home/hot'
  })
}