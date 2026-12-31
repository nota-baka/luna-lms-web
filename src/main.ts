import { router } from '@/router.ts'
import 'inter-ui/inter.css'
import { createApp } from 'vue'
import App from './App.vue'
import './assets/defaults.css'
import './assets/global.css'
import './assets/theme.css'

const app = createApp(App)

app.use(router)

app.mount('#app')
