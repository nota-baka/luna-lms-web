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
        <time>{{ new Date(startsAt).toLocaleDateString() }}</time>
        <span aria-hidden="false" v-show="endsAt"> - </span>
        <time v-show="endsAt">{{ endsAt ? new Date(endsAt).toLocaleDateString() : "" }}</time>
      </p>
    </header>
    <p> {{ description }} </p>
  </article>
</template>

<style lang="css" scoped>
article {
  background-color: var(--color-bg);
  padding: 0.5rem;
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--border-radius);
  box-shadow: var(--shadow-size) var(--shadow-size) var(--shadow-color);
}

header {
  background-color: var(--color-text);
  padding: 0.5rem;
  color: var(--color-bg);
  border-radius: var(--border-radius);
}

</style>
