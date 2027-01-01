<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  id: string
  title: string
  description: string
  keywords: string[]
  startsAt: Date
  endsAt?: Date | null
}>()

const courseLink = computed(() => `/course/${props.id}`)
</script>

<template>
  <article class="item-cont">
    <RouterLink class="rlink" :to="courseLink">
      <header>
        <h3>{{ props.title }}</h3>
        <p>
          <time>{{ startsAt.toLocaleDateString() }}</time>
          <span aria-hidden="false" v-show="endsAt"> - </span>
          <time v-show="endsAt">{{ endsAt ? endsAt.toLocaleDateString() : '' }}</time>
        </p>
      </header>
    </RouterLink>
    <p>{{ description }}</p>
  </article>
</template>

<style lang="css" scoped>
.rlink:hover header, .rlink:focus-within header {
  background-color: var(--color-accent);
  color: var(--color-text)
}

article:has(> .rlink:hover, .rlink:focus-within) {
  border-color: var(--color-accent)
}

header {
  background-color: var(--color-text);
  padding: 0.5rem;
  color: var(--color-bg);
}
</style>
