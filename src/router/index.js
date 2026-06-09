import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AdminView from '../views/AdminView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView,
    meta: {
      title: 'VigilOne Nigeria | Personal Safety & Emergency Alert Device'
    }
  },
  {
    path: '/admin',
    name: 'Admin',
    component: AdminView,
    meta: {
      title: 'Admin Dashboard | VigilOne Analytics',
      requiresAuth: true
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    } else {
      return { top: 0 }
    }
  }
})

// Navigation Guard for title update and route protection
router.beforeEach((to, from, next) => {
  // Update document title for SEO
  document.title = to.meta.title || 'SafeTap'
  
  // Basic hook check for auth
  if (to.matched.some(record => record.meta.requiresAuth)) {
    const isAdminAuthenticated = localStorage.getItem('vigilone_admin_auth') === 'true'
    
    // We will allow the View component itself to handle rendering the login lock
    // to keep the routing fluid.
    next()
  } else {
    next()
  }
})

export default router
