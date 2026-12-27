import Dashboard from '@/comps/Dashboard/DashboardView.vue'
import Forum from '@/comps/Forum/ForumView.vue'
import Login from '@/comps/Login/LoginView.vue'
import Cookies from 'js-cookie'
import { createMemoryHistory, createRouter } from 'vue-router'
import CourseView from './comps/Course/CourseView.vue'

const routes = [
  {
    path: '/',
    redirect: () => {
      const savedRoute = localStorage.getItem('last_route')
      if (savedRoute && savedRoute !== '/') {
        return savedRoute
      }
      return '/dashboard'
    },
  },
  { path: '/login', component: Login },
  { path: '/dashboard', component: Dashboard },
  { path: '/forum', component: Forum },
  { path: '/course/:id', component: CourseView },
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})

router.beforeEach((to) => {
  const deviceId = Cookies.get('device_id')
  if (!deviceId && to.path !== '/login') {
    return '/login'
  }
})

router.afterEach((to) => {
  if (to.path != '/login') {
    localStorage.setItem('last_route', to.fullPath)
  }
})
