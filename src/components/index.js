// 将所有组件进行全局注册
// 通过插件的形式
import Sku from './XtxSku/index.vue'
import ImageView from './ImageViews/index.vue'

export const componentPlugin = {
  install(app) {
    // 遍历注册
    // app.component('组件名字','组件配置对象')
    app.component("XtxSku", Sku)
    app.component("XtxImageView", ImageView)
  }
}
