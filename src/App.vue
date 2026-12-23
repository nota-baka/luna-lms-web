<script setup lang="ts">
import MainPanel from '@/comps/ToolbarPanel/MainPanel.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const isLoginRoute = computed<boolean>(() => route.path === '/login')
const showPanel = computed<boolean>(() => !isLoginRoute.value)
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
