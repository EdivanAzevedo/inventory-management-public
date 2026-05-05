import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'

const routes = [
  {
    path: '/login',
    component: () => import('@/layouts/AuthLayout.vue'),
    children: [
      { path: '', name: 'login', component: () => import('@/views/auth/LoginView.vue') },
    ],
  },
  {
    path: '/',
    component: () => import('@/layouts/AppLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '',         name: 'dashboard',      component: () => import('@/views/DashboardView.vue') },
      { path: 'products', name: 'products',        component: () => import('@/views/products/ProductsView.vue') },
      { path: 'products/:id', name: 'product-detail', component: () => import('@/views/products/ProductDetailView.vue') },
      { path: 'stock',    name: 'stock',           component: () => import('@/views/stock/StockView.vue') },
      { path: 'report',   name: 'report',          component: () => import('@/views/stock/StockReportView.vue') },
    ],
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return { name: 'login' }
  }
  if (to.name === 'login' && auth.isAuthenticated) {
    return { name: 'dashboard' }
  }
})

export default router
