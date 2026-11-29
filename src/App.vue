<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import Cookies from 'js-cookie'
import MainPanel from '@/comps/ToolbarPanel/MainPanel.vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()

const isLoginRoute = computed<boolean>(() => route.path === '/login')
const showPanel = computed<boolean>(() => !isLoginRoute.value)

const deviceId = ref<string | undefined>(undefined)

onMounted(() => {
  deviceId.value = Cookies.get('device_id')
  if (deviceId.value === undefined) {
    useRouter().push('/login')
  } else {
    useRouter().push('/dashboard')
  }
})
</script>

<template>
  <MainPanel id="main-panel" v-show="showPanel" />
  <RouterView id="main-view" />
</template>

<style scoped>
#main-panel {
  width: 100%;
}
#main-view {
  background-color: var(--color-bg);
}
</style>
