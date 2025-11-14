import httpInstance from '@/utils/http'

// 轮播图数据
export function getBannerAPI() {
  return httpInstance({
    url: '/home/banner'
  })
}