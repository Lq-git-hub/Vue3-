import request from '@/utils/http'

// 获取子分类数据
export const getCategoryFilterAPI = (id) => {
  return request({
    url: '/category/sub/filter',
    params: {
      id
    }
  })
}

// 获取分类列表（导航数据）
export const getSubCategoryAPI = (data) => {
  return request.post('/category/goods/temporary', data)
}
