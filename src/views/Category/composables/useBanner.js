// 轮播图代码封装
import { getBannerAPI } from '@/api/home'
import { ref, onMounted } from 'vue'
// 轮播图
export function useBanner() {
  const bannerList = ref([])
  const getBanner = async () => {
    const res = await getBannerAPI('2')
    bannerList.value = res.result
    console.log(bannerList.value)
  }
  onMounted(() => getBanner())
  return {
    bannerList
  }
}

