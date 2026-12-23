<script setup lang="ts">
// JUST FOR TEST
  const props = defineProps<{
    id: string
    title: string
    description: string
    keywords: string[]
    startsAt: Date
    endsAt?: Date
  }>()
</script>

<template>
  <li>
    <h3>{{ props.title }}</h3>
    <p>{{ props.description }}</p>
    <!-- <p>{{ props.startsAt.toLocaleString() }}</p> -->
    <!-- <p v-show="endsAt">{{ props.endsAt?.toLocaleDateString() }}</p> -->
  </li>
</template>

<style lang="css" scoped>

</style>
