<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  id: string
  title: string
  visible: boolean
  startsAt: Date
  endsAt?: Date | null
  maxSessionTime?: number | null
  now: number
}>()

const MS_PER_DAY = 24 * 60 * 60 * 1000

function startOfLocalDayMs(input: Date | number): number {
  const d = input instanceof Date ? new Date(input.getTime()) : new Date(input)
  d.setHours(0, 0, 0, 0)
  return d.getTime()
}

const daysUntilEnd = computed(() => {
  if (!props.endsAt) {
    return undefined
  }

  const endMs = props.endsAt.getTime()
  if (Number.isNaN(endMs)) {
    return undefined
  }

  const diffDays = (startOfLocalDayMs(endMs) - startOfLocalDayMs(props.now)) / MS_PER_DAY
  return Math.round(diffDays)
})

const dueTimeClass = computed(() => {
  const days = daysUntilEnd.value
  if (days === undefined || days > 3) {
    return 'no-due'
  }
  if (days > 0) {
    return 'due-close'
  }
  if (days === 0) {
    return 'due-today'
  }
  return 'due-past'
})

const dueTimeMsg = computed(() => {
  const days = daysUntilEnd.value
  if (days === undefined || days > 3) {
    return undefined
  }
  if (days === 0) {
    return 'Due date is today'
  }
  if (days > 0) {
    const unit = days === 1 ? 'day' : 'days'
    return `${days} ${unit} remaining until due date`
  }

  const overdueDays = Math.abs(days)
  const unit = overdueDays === 1 ? 'day' : 'days'
  return `Task is overdue by ${overdueDays} ${unit}`
})
</script>

<template>
  <article>
    <!-- <RouterLink class="rlink" :to=""> -->
    <header>
      <!-- TODO: add usage of max session time -->
      <h3>{{ props.title }}</h3>
      <p>
        <time>{{ startsAt.toLocaleDateString() }}</time>
        <span aria-hidden="false" v-show="endsAt"> - </span>
        <time v-show="endsAt">{{ endsAt ? endsAt.toLocaleDateString() : '' }}</time>
      </p>
    </header>
    <!-- </RouterLink> -->
    <p :class="dueTimeClass" v-show="dueTimeClass != 'no-due'">{{ dueTimeMsg ? dueTimeMsg : '' }}</p>
  </article>
</template>

<style>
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
