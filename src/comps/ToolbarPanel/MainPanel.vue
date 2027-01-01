<script setup lang="ts">
import { doLogout } from '@/helpers';
import { useRouter } from 'vue-router'

const router = useRouter()

function triggerRoute(route: string) {
  router.push(route)
}
</script>

<template>
  <div class="flex-row">
    <button @click="doLogout">Logout</button>
    <button @click="triggerRoute('/dashboard')">Dashboard</button>
    <button @click="triggerRoute('/forum')">Forum</button>
  </div>
</template>

<style scoped>
.flex-row {
  border-radius: 0;
  padding: 0.4em;
  gap: 0.4em;
}
</style>
