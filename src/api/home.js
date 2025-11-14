import httpInstance from '@/utils/http'

// 轮播图数据
export function getBannerAPI(distributionSite) {
  return httpInstance({
    url: '/home/banner',
    // 参数
    params: {
      distributionSite
    }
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

// 商品分类数据
//  * @description: 获取所有商品模块
//  * @param {*}
//  * @return {*}
export const getGoodsAPI = () => {
  return httpInstance({
    url: '/home/goods'
  })
}