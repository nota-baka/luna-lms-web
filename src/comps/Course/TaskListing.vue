<script setup lang="ts">
import { TaskGetPaged } from '@/api'
import type { Task } from '@/types/infer/entities'
import { ApiError } from '@/types/infer/errs'
import { useInfiniteScroll } from '@vueuse/core'
import { computed, ref, useTemplateRef } from 'vue'
import TaskItem from './TaskItem.vue'

const props = defineProps<{
  courseId: string
}>()

const taskList = ref<Task[]>([])
const currentPage = ref<number>(0)
const totalPages = ref<number>(1)
const pageLimit = 100

const sortTasks = (ts1: Task, ts2: Task) => {
  const t1 = ts1.startsAt.getTime()
  const t2 = ts2.startsAt.getTime()
  if (t1 > t2) return 1
  if (t1 < t2) return -1
  return 0
}

const sortedTasks = computed(() => {
  return taskList.value.sort(sortTasks)
})

async function updateTaskList() {
  try {
    const data = await TaskGetPaged(props.courseId, currentPage.value + 1, pageLimit)
    taskList.value = taskList.value.concat(data.tasks)
    currentPage.value = data.currentPage
    totalPages.value = data.totalPages
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown error')
    }
  }
}

// Shared current moment value to not recalculate for each task
const now = Date.now()

const scrollView = useTemplateRef('scroll-view')

useInfiniteScroll(
  scrollView,
  () => {
    updateTaskList()
  },
  {
    distance: pageLimit,
    canLoadMore: () => currentPage.value < totalPages.value,
  },
)
</script>

<template>
  <div class="root" ref="scroll-view">
    <section>
      <h2>Tasks</h2>
      <div class="tasks-grid">
        <TaskItem
          v-for="task in sortedTasks"
          :key="task.id"
          :id="task.id"
          :title="task.title"
          :visible="task.visible"
          :startsAt="task.startsAt"
          :endsAt="task.endsAt"
          :maxSessionTime="task.maxSessionTime"
          :now="now"
        />
      </div>
    </section>
  </div>
</template>

<style lang="css" scoped>
.root {
  margin: 0.5rem;
  padding: 0.5rem;
  border: var(--border-width) solid var(--color-border);
}
section h2 {
  margin: 1rem;
  color: var(--color-text);
}
.tasks-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
</style>
