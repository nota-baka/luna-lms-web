<script lang="ts" setup>
const props = defineProps<{
  title: string
  description: string
  route: string
}>()
</script>

<template>
  <article class="item-cont">
    <RouterLink class="rlink" :to="props.route">
      <h2>{{ props.title }}</h2>
      <p>{{ props.description }}</p>
    </RouterLink>
  </article>
</template>

<style lang="css" scoped>
h2 {
  background-color: var(--color-text);
  padding: 0.5rem;
  color: var(--color-bg);
}

.rlink:hover h2,
.rlink:focus-within h2 {
  background-color: var(--color-accent);
  color: var(--color-text);
}
</style>
