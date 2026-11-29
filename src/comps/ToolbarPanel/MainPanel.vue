<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function triggerRoute(route: string) {
  router.push(route)
}
</script>

<template>
  <div>
    <button @click="triggerRoute('/dashboard')">Dashboard</button>
    <button @click="triggerRoute('/forum')">Forum</button>
  </div>
</template>

<style scoped>
button {
  padding: 10px;
  margin: 5px;
  background-color: var(--color-bg);
  color: var(--color-text);
  border: 2px solid var(--color-border);
  border-radius: 5px;
}
</style>
