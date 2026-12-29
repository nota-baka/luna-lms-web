<script lang="ts" setup>
const props = defineProps<{
  title: string
  description: string
  route: string
}>()
</script>

<template>
  <article>
    <RouterLink class="rlink" :to="props.route">
      <h2>{{ props.title }}</h2>
      <p>{{ props.description }}</p>
    </RouterLink>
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

.rlink {
  text-decoration: none;
}

.rlink:hover h2,
.rlink:focus-within h2 {
  background-color: var(--color-accent);
  color: var(--color-text);
}

h2 {
  background-color: var(--color-text);
  padding: 0.5rem;
  color: var(--color-bg);
  border-radius: var(--border-radius);
}

p {
  color: var(--color-text)
}

</style>
