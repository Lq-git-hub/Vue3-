<script setup>
// 引入子分类数据
import { getCategoryFilterAPI, getSubCategoryAPI } from '@/api/subCategory'
import GoodsItem from '../Home/components/GoodsItem.vue'
import { onMounted, ref } from 'vue'
import {useRoute} from 'vue-router'
const route = useRoute()

// 子分类数据
const categoryData = ref([])
// 获取子分类数据
const getCategoryFilter = async () => {
  const res = await getCategoryFilterAPI(route.params.id)
  categoryData.value = res.result
}

// 导航数据
const goodList = ref([])
const reqData = ref({
  categoryId: route.params.id,
  page: 1,
  pageSize: 20,
  sortField: 'publishTime'
})  // 参数对象
// 获取导航数据
const getGoodList = async () => {
  const res = await getSubCategoryAPI(reqData.value)
  goodList.value = res.result.items
}

// 点击切换排序字段
const handleClick = (tab) => {
  reqData.value.sortField = tab
  reqData.value.page = 1
  getGoodList()
}

// 加载更多
const disabled = ref(false) // 监听是否加载完所有数据
const load =async () => {
  if (disabled.value) return
  reqData.value.page++
  const res = await getSubCategoryAPI(reqData.value)
  goodList.value.push(...res.result.items)
  if (res.result.items.length === 0) {
    disabled.value = true
  }
}

onMounted(() => {
  getCategoryFilter()
  getGoodList()
})

</script>

<template>
  <div class="container ">
    <!-- 面包屑 -->
    <div class="bread-container">
      <el-breadcrumb separator=">">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item :to="{ path: '/category/' + categoryData.parentId }">{{ categoryData.parentName }}
        </el-breadcrumb-item>
        <el-breadcrumb-item>{{ categoryData.name }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="sub-container">
      <el-tabs v-model="reqData.sortField" @tab-change="handleClick">
        <el-tab-pane label="最新商品" name="publishTime"></el-tab-pane>
        <el-tab-pane label="最高人气" name="orderNum"></el-tab-pane>
        <el-tab-pane label="评论最多" name="evaluateNum"></el-tab-pane>
      </el-tabs>
      <div v-infinite-scroll="load" class="body">
         <!-- 商品列表,无限加载-->
        <GoodsItem v-for="item in goodList" :key="item.id" :goods="item" />
      </div>
    </div>
  </div>

</template>



<style lang="scss" scoped>
.bread-container {
  padding: 25px 0;
  color: #666;
}

.sub-container {
  padding: 20px 10px;
  background-color: #fff;

  .body {
    display: flex;
    flex-wrap: wrap;
    padding: 0 10px;
  }

  .goods-item {
    display: block;
    width: 220px;
    margin-right: 20px;
    padding: 20px 30px;
    text-align: center;

    img {
      width: 160px;
      height: 160px;
    }

    p {
      padding-top: 10px;
    }

    .name {
      font-size: 16px;
    }

    .desc {
      color: #999;
      height: 29px;
    }

    .price {
      color: $priceColor;
      font-size: 20px;
    }
  }

  .pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: center;
  }


}
</style>