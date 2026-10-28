import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/driver/:name',
      name: 'driver',
      component: () => import('@/views/DriverView.vue'),
    },
    {
      path: '/constructor/:name',
      name: 'constructor',
      component: () => import('@/views/ConstructorView.vue'),
    }
  ],
  scrollBehavior: () => ({ top: 0 }),
})

export default router
