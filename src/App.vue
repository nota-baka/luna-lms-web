<script setup lang="ts">
import MainPanel from '@/comps/ToolbarPanel/MainPanel.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isLoginRoute = computed<boolean>(() => route.path === '/login')
const isAdminRoute = computed<boolean>(() => route.path.startsWith('/admin'))
const showPanel = computed<boolean>(() => !isLoginRoute.value && !isAdminRoute.value)
</script>

<template>
  <div class="root">
    <MainPanel id="main-panel" v-show="showPanel" />
    <RouterView id="main-view" />
  </div>
</template>

<style scoped>
.root {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

#main-panel {
  background-color: var(--color-text);
  width: 100vw;
  height: 3rem;
}
</style>
