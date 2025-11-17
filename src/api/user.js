import request from '@/utils/http'

// 登录接口
export const loginAPI = (data) => {
  return request({
    url: '/login',
    method: 'POST',
    data
  })
}