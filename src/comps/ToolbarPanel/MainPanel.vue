<script setup lang="ts">
import { doLogout } from '@/helpers';
import { useRouter } from 'vue-router'

const router = useRouter()

function triggerRoute(route: string) {
  router.push(route)
}
</script>

<template>
  <div class="panel">
    <button @click="doLogout">Logout</button>
    <button @click="triggerRoute('/dashboard')">Dashboard</button>
    <button @click="triggerRoute('/forum')">Forum</button>
  </div>
</template>

<style scoped>
.panel {
  display: flex;
  flex-direction: row;
}
button {
  margin: 0.4em;
  background-color: var(--color-bg-dimmed);
  color: var(--color-text);
  font-weight: bold;
  border: var(--border-width) double var(--color-bg-dimmed);
  border-radius: var(--border-radius);
}
button:hover {
  background-color: var(--color-accent);
  border-color: var(--color-text);
}
</style>
