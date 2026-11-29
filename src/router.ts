import { createMemoryHistory, createRouter } from 'vue-router'
import Dashboard from '@/Dashboard/DashboardView.vue'
import Login from '@/Login/LoginView.vue'
import Forum from '@/Forum/ForumView.vue'
import Course from '@/Course/CourseView.vue'

const routes = [
  { path: '/login', component: Login },
  { path: '/dashboard', component: Dashboard },
  { path: '/forum', component: Forum },
  { path: '/course', component: Course },
]

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
})
