<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  id: string
  title: string
  description: string
  keywords: string[]
  startsAt: Date
  endsAt?: Date
  managers?: string[]
}>()

const startsAtLocale = computed<string>(() => props.startsAt.toLocaleDateString())
const endsAtLocale = computed<string>(() => props.endsAt ? props.endsAt.toLocaleDateString() : '')
const keywordsJoined = computed<string>(() => props.keywords.join(', '))
</script>

<template>
  <dl class="flex-row item-cont">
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
    <div></div>
  </dl>
  <slot></slot>
</template>

<style lang="css" scoped>
dl {
  flex: 1 0 auto;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(5, 12rem) 1fr;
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

.tooltip {
  display: none;
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  padding: 0.3rem;
  color: var(--color-text);
  overflow-wrap: anywhere;
}

dd:hover + .tooltip,
dd:focus-visible + .tooltip {
  display: flex;
  align-items: center;
  justify-content: center;
}

dd:focus-visible + .tooltip {
  outline: var(--border-width) solid var(--color-accent);
}
</style>
