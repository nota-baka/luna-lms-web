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

<template>
  <div class="root">
    <button @click="doLogout">Logout</button>
    <h1>Admin Panel</h1>
    <div class="scroll-view flex-col">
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
h1 {
  border-radius: 0;
}

button {
  font-size: 2em;
  border: none;
  border-radius: 0;
}
</style>
