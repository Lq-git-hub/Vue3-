<script setup>
import HomeBanner from './components/HomeBanner.vue'
import HomeCategory from './components/HomeCategory.vue'
import HomeProduct from './components/HomeProduct.vue'
import HomeHot from './components/HomeHot.vue'
import HomeNew from './components/HomeNew.vue'
import HomePanel from './components/Homepanel.vue'
</script>
<template>
  <div class="container">
    <HomeCategory></HomeCategory>
    <HomeBanner></HomeBanner>
  </div>
  <HomeNew></HomeNew>
  <HomeHot></HomeHot>
  <HomeProduct></HomeProduct>
  <!-- 测试面板组件 -->
  <HomePanel title="新鲜好物" subTitle="新鲜出炉 品质靠谱">
    <div>
      新鲜好物
    </div>
  </HomePanel>
  <HomePanel title="人气推荐" subTitle="热门商品 总有一款适合你">
    <div>
      人气推荐
    </div>
  </HomePanel>
</template>