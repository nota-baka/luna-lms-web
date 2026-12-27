<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import TaskListing from './TaskListing.vue';

const route = useRoute()
const courseId = computed(() => {
  const raw = route.params.id
  if (Array.isArray(raw)) return raw[0] ?? ''
  return raw ?? ''
})

</script>

<template>
  <TaskListing class="task-view" :courseId="courseId"/>
</template>

<style lang="css" scoped>
.task-view {
  overflow-y: auto;
}
</style>
