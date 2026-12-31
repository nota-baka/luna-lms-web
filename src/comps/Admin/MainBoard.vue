<script setup lang="ts">
import { doLogout } from '@/helpers'
import MainBoardItem from './MainBoardItem.vue'

const items = <
  {
    title: string
    description: string
    route: string
  }[]
>[
  { title: 'Accounts', description: 'Manage accounts', route: '/admin/accounts' },
  { title: 'Courses', description: 'Manage courses', route: '/admin/courses' },
]
</script>

<script lang="ts" setup></script>

<template>
  <div class="root">
    <button @click="doLogout">Logout</button>
    <h1>Admin Panel</h1>
    <div class="listing">
      <MainBoardItem
        v-for="item in items"
        :key="item.title"
        :title="item.title"
        :description="item.description"
        :route="item.route"
      />
    </div>
  </div>
</template>

<style lang="css" scoped>
.root {
  padding: 1rem;
}

h1 {
  background-color: var(--color-text);
  padding: 0.5rem;
  color: var(--color-bg);
  border-radius: var(--border-radius);
}

button {
  background-color: var(--color-bg);
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
  font-weight: bold;
}

button:hover {
  background-color: var(--color-text);
  color: var(--color-bg);
}

.listing * {
  margin-bottom: 1rem;
}
</style>
