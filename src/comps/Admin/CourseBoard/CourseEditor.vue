<script setup lang="ts">
import type { Course } from '@/types/infer/entities'
import { computed, ref, watch } from 'vue'

const props = defineProps<{
  id?: string
  title?: string
  description?: string
  keywords?: string[]
  startsAt?: Date
  endsAt?: Date
  managers?: string[]
  isSubmitting: boolean
}>()

const formTitle = ref<string>(props.title ?? '')
const formDescription = ref<string>(props.description ?? '')
const formKeywords = ref<string[]>(props.keywords ?? [])
const formStartsAt = ref<Date>(props.startsAt ?? new Date())
const formEndsAt = ref<Date | undefined>(props.endsAt)
const formEndsAtEnabled = ref<boolean>(props.endsAt ? true : false)
const formManagers = ref<string[]>(props.managers ?? [])

const formKeywordsText = ref<string>(formKeywords.value.join(' '))
watch(formKeywordsText, (v: string) => {
  formKeywords.value = v.split(/[,\s]+/).filter((w: string) => w.length > 0)
})

const formStartsAtText = ref<string>(toDateInputValue(formStartsAt.value))
watch(formStartsAtText, (v: string) => {
  if (v) {
    formStartsAt.value = fromDateInputValue(v)
  }
})

const formEndsAtText = ref<string>(formEndsAt.value ? toDateInputValue(formEndsAt.value) : '')
watch(formEndsAtText, (v: string) => {
  formEndsAt.value = v ? fromDateInputValue(v) : undefined
})

function toDateInputValue(d: Date): string {
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${month}-${day}`
}

function fromDateInputValue(v: string): Date {
  return new Date(v + 'T00:00:00')
}

const editMode = computed<boolean>(() => (props.id ? true : false))

const emit = defineEmits<{
  (
    e: 'edit',
    {
      id,
      title,
      description,
      keywords,
      startsAt,
      endsAt,
      managers,
    }: {
      id: string
      title?: string
      description?: string
      keywords?: string[]
      startsAt?: Date
      endsAt?: Date | null // null clears the end date, undefined leaves it unchanged
      managers?: string[]
    },
  ): void
  (
    e: 'create',
    {
      title,
      description,
      keywords,
      startsAt,
      endsAt,
      managers,
    }: {
      title: string
      description: string
      keywords: string[]
      startsAt: Date
      endsAt?: Date
      managers?: string[]
    },
  ): void
}>()

async function edit() {
  if (!props.id) {
    return
  }
  const effectiveEndsAt = formEndsAtEnabled.value ? formEndsAt.value : undefined
  emit('edit', {
    id: props.id,
    title: formTitle.value === props.title ? undefined : formTitle.value,
    description: formDescription.value === props.description ? undefined : formDescription.value,
    keywords: formKeywords.value === props.keywords ? undefined : formKeywords.value,
    startsAt: formStartsAt.value === props.startsAt ? undefined : formStartsAt.value,
    endsAt: effectiveEndsAt === props.endsAt ? undefined : (effectiveEndsAt ?? null),
    managers: formManagers.value.length === 0 ? undefined : formManagers.value,
  })
}

async function create() {
  if (editMode.value) {
    return
  }
  emit('create', {
    title: formTitle.value,
    description: formDescription.value,
    keywords: formKeywords.value,
    startsAt: formStartsAt.value,
    endsAt: formEndsAtEnabled.value ? formEndsAt.value : undefined,
    managers: formManagers.value.length === 0 ? undefined : formManagers.value,
  })
}
</script>

<template>
  <form class="form-two-col item-cont" @submit.prevent="editMode ? edit : create">
    <label for="title">Title:</label>
    <input id="title" type="text" placeholder="Linux Essentials" required v-model="formTitle" />
    <label for="description">Description:</label>
    <input
      id="description"
      type="text"
      placeholder="Basic Linux CLI commands and environment usage"
      v-model="formDescription"
    />
    <label for="keywords">Keywords:</label>
    <input
      id="keywords"
      type="text"
      placeholder="linux cli administration"
      v-model="formKeywordsText"
    />
    <label for="starts-at">Start date:</label>
    <input id="starts-at" type="date" v-model="formStartsAtText" />
    <label for="ends-at">End date:</label>
    <span>
      <input
        id="ends-at-enabled"
        type="checkbox"
        v-model="formEndsAtEnabled"
        aria-label="Enable end date"
      />
      <input id="ends-at" type="date" v-model="formEndsAtText" :disabled="!formEndsAtEnabled" />
    </span>
    <button type="submit">{{ editMode ? 'Edit' : 'Create' }}</button>
  </form>
</template>

<style lang="css" scoped>
button[type='submit'] {
  grid-column: span 2;
}
</style>
