import { createMemoryHistory, createRouter } from 'vue-router'
import Dashboard from '@/comps/Dashboard/DashboardView.vue'
import Login from '@/comps/Login/LoginView.vue'
import Forum from '@/comps/Forum/ForumView.vue'
import Course from '@/comps/Course/CourseView.vue'

const routes = [
  { path: '/', redirect: { path: '/login' } },
  { path: '/login', component: Login },
  { path: '/dashboard', component: Dashboard },
  { path: '/forum', component: Forum },
  { path: '/course', component: Course },
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})
