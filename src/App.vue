<script setup lang="ts">
import MainPanel from '@/ToolbarPanel/MainPanel.vue'
</script>

<template>
  <MainPanel id="main-panel" />
  <RouterView />
</template>

<style scoped>
#main-panel {
  width: 100%;
  display: none;
}
</style>
