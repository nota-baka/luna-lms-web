<script setup lang="ts">
import { useRouter } from 'vue-router'
import { AuthLogout } from '@/api'
import { ApiError } from '@/types/infer/errs'
import Cookies from 'js-cookie'

const router = useRouter()

function triggerRoute(route: string) {
  router.push(route)
}

async function doLogout() {
  try {
    const res = await AuthLogout()
    if (res === undefined) {
      Cookies.remove('id')
      Cookies.remove('email')
      Cookies.remove('name')
      Cookies.remove('role')
      triggerRoute('/login')
    } else {
      alert('failed to logout')
    }
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown message')
    }
  }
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
