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
  background-color: #fffaf0;
  color: #5f3e20;
  border: 2px solid #5f3e20;
  border-radius: 5px;
}
button:hover {
  background-color: #ccc8be;
}
</style>
