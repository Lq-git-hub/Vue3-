// 分类数据代码
// 引入分类数据接口
// 引入路由钩子
import { onBeforeRouteUpdate } from 'vue-router'
import { getCategoryAPI } from '@/api/category'
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
// 分类数据
export function useCategory() {
  const route = useRoute()
  const categoryData = ref({})
  const getCategory = async (id = route.params.id) => {
    // 1.获取路由参数中的id
    // 2.根据id调用接口获取分类数据
    const res = await getCategoryAPI(id)
    console.log(res)
    categoryData.value = res.result
  }
  onMounted(() => { getCategory() })
  // 路由更新时调用
  onBeforeRouteUpdate((to) => { getCategory(to.params.id) })
  // 返回分类数据
  return {
    categoryData
  }
}