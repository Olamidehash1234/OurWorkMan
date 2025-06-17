import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
import Home from '../views/Home/index.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: Home
      },
      {
        path: 'service',
        name: 'service',
        component: () => import('../views/Service/index.vue')
      },
    //   {
    //     path: 'about',
    //     name: 'about',
    //     component: () => import('../views/About/index.vue')
    //   }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
