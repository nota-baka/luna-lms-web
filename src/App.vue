<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Cookies from 'js-cookie'
import MainPanel from '@/comps/ToolbarPanel/MainPanel.vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const isLoginRoute = computed<boolean>(() => route.path === '/login')
const showPanel = computed<boolean>(() => !isLoginRoute.value)

router.beforeEach((to) => {
  const deviceId = Cookies.get('device_id')
  if (!deviceId && to.path !== '/login') {
    return '/login'
  }
})
</script>

<template>
    <MainPanel id="main-panel" v-show="showPanel" />
    <RouterView id="main-view" />
</template>

<style scoped>
#main-panel {
  background-color: var(--color-text);
  width: 100%;
}

#main-view {
  padding: 1rem;
}
</style>
