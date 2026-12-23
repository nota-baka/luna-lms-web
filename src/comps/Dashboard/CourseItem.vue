<script setup lang="ts">
// JUST FOR TEST
  const props = defineProps<{
    id: string
    title: string
    description: string
    keywords: string[]
    startsAt: string
    endsAt?: string
  }>()
</script>

<template>
  <article>
    <header>
      <h3>{{ props.title }}</h3>
      <p>
        <time>{{ new Date(startsAt).toLocaleString() }}</time>
        <span aria-hidden="false" v-show="endsAt"> - </span>
        <time v-show="endsAt">{{ endsAt ? new Date(endsAt).toLocaleString : "" }}</time>
      </p>
    </header>
    <p> {{ description }} </p>
  </article>
</template>

<style lang="css" scoped>
article {
  background-color: var(--color-bg);
  padding: 1rem;
  color: var(--color-fg);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
}
</style>
