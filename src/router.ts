import Cookies from 'js-cookie'
import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'

const Login = () => import('@/comps/Login/LoginView.vue')
const Dashboard = () => import('@/comps/Dashboard/DashboardView.vue')
const Forum = () => import('@/comps/Forum/ForumView.vue')
const CourseView = () => import('@/comps/Course/CourseView.vue')
const AdminMainBoard = () => import('@/comps/Admin/MainBoard.vue')
const AdminAccounts = () => import('@/comps/Admin/AccountBoard/AccountListing.vue')
const AdminCourses = () => import('@/comps/Admin/CourseBoard/CourseListing.vue')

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
  { path: '/admin', component: AdminMainBoard },
  { path: '/admin/accounts', component: AdminAccounts },
  { path: '/admin/courses', component: AdminCourses },
]

export const router = createRouter({
  history: createWebHistory(),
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
