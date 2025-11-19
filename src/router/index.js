import { createRouter, createWebHistory } from 'vue-router'
import Login from '@/views/Login/index.vue'
import Layout from '@/views/Layout/index.vue'
import Home from '@/views/Home/index.vue'
import Category from '@/views/Category/index.vue'
import subCategory from '@/views/subCategory/index.vue'
import detail from '@/views/Detail/index.vue'
import CartList from '@/views/CartList/index.vue'
import checkout from '@/views/Checkout/index.vue'
import Pay from '@/views/Pay/index.vue'
import Payback from '@/views/Pay/payback.vue'
import Member from '@/views/Member/index.vue'
import userOrder from '@/views/Member/components/userOrder.vue'
import userInfo from '@/views/Member/components/userInfo.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Layout,
      children: [
        {
          path: '',
          component: Home
        },
        {
          path: 'category/:id',
          component: Category
        },
        {
          path: 'category/sub/:id',
          component: subCategory
        },
        {
          path: 'detail/:id',
          component: detail
        },
        {
          path: 'cartList',
          component: CartList
        },
        {
          path: 'checkout',
          component: checkout
        },
        {
          path: 'pay',
          component: Pay
        },
        {
          path: 'paycallback',
          component: Payback
        },
        {
          path: 'member',
          component: Member,
          children: [
            {
              path: 'user',
              component: userInfo
            },
            {
              path: 'order',
              component: userOrder
            }
          ]
        }
      ]
    },
    {
      path: '/login',
      component: Login
    }
  ],
  scrollBehavior() {
    return {
      top: 0
    }
  }
})

export default router
