<script setup lang="ts">
import type { Course } from '@/types/infer/entities'
import { computed } from 'vue'

const props = defineProps<{
  id: string
  title: string
  description: string
  keywords: string[]
  startsAt: Date
  endsAt?: Date
  isDeleted: boolean
}>()

const emit = defineEmits<{
  (e: 'edit', course: Course): void
  (e: 'delete', id: string): void
  (e: 'restore', id: string): void
}>()

const startsAtLocale = computed<string>(() => props.startsAt.toLocaleDateString())
const endsAtLocale = computed<string>(() => (props.endsAt ? props.endsAt.toLocaleDateString() : ''))
const keywordsJoined = computed<string>(() => props.keywords.join(', '))

const colNum = computed<number>(() => (props.endsAt ? 5 : 4))

const course = computed<Course>(() => ({
  id: props.id,
  title: props.title,
  description: props.description,
  keywords: props.keywords,
  startsAt: props.startsAt,
  endsAt: props.endsAt,
  isDeleted: props.isDeleted,
}))

function editCourse() {
  emit('edit', course.value)
}

function toggleCourse() {
  if (props.isDeleted) {
    emit('restore', props.id)
  } else {
    emit('delete', props.id)
  }
}
</script>

<template>
  <dl class="item-cont" :class="{ 'item-deleted': props.isDeleted }">
    <div class="dark-bg">
      <dt>Title</dt>
      <dd tabindex="0">{{ props.title }}</dd>
      <span class="tooltip item-cont">{{ props.title }}</span>
    </div>
    <div class="dark-bg">
      <dt>Description</dt>
      <dd tabindex="0">{{ props.description }}</dd>
      <span class="tooltip item-cont">{{ props.description }}</span>
    </div>
    <div class="dark-bg">
      <dt>Keywords</dt>
      <dd tabindex="0">{{ keywordsJoined }}</dd>
      <span class="tooltip item-cont">{{ keywordsJoined }}</span>
    </div>
    <div class="dark-bg">
      <dt>Start Date</dt>
      <dd tabindex="0">{{ startsAtLocale }}</dd>
      <span class="tooltip item-cont">{{ startsAtLocale }}</span>
    </div>
    <div class="dark-bg" v-if="endsAtLocale">
      <dt>End Date</dt>
      <dd tabindex="0">{{ endsAtLocale }}</dd>
      <span class="tooltip item-cont">{{ endsAtLocale }}</span>
    </div>
    <div class="spacer"></div>
    <div class="flex-col">
      <button @click="editCourse">Edit</button>
      <button @click="toggleCourse">
        {{ props.isDeleted ? 'Restore' : 'Delete' }}
      </button>
    </div>
  </dl>
</template>

<style lang="css" scoped>
dl {
  flex: 1 0 auto;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(v-bind(colNum), 12rem) 1fr 6rem;
  gap: 0.5rem;
  margin: 0;
  padding: 0.2rem;
  overflow-x: auto;
  overflow-y: hidden;
}

dd {
  overflow-x: auto;
  white-space: nowrap;
  min-width: 0;
  scrollbar-width: thin;
  padding: 0.3rem;
}

dl div {
  position: relative;
  justify-content: space-evenly;
  text-align: center;
  padding: 0.2rem;
}

dd:hover + .tooltip,
dd:focus-visible + .tooltip {
  display: flex;
}

dd:focus-visible + .tooltip {
  outline: var(--border-width) solid var(--color-accent);
}

.flex-col {
  gap: 0;
}

.item-deleted {
  background-color: grey;
}
</style>
