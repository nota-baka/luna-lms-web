<script setup lang="ts">
import { CourseGetPaged } from '@/api'
import type { Course } from '@/types/infer/entities'
import { ApiError } from '@/types/infer/errs'
import { useInfiniteScroll } from '@vueuse/core'
import { computed, ref, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import CourseItem from './CourseItem.vue'

const router = useRouter()
// TODO: Course creation view

const courseList = ref<Course[]>([])

const orderBy = ref<string>('startsAt')
const filterBy = ref<string>('title')
const filterValue = ref<string>('')

const isSubmitting = ref<boolean>(false)

const preparedList = computed<Course[]>(() => {
  const fv = filterValue.value.trim().toLowerCase()
  const compareStr = (a: string, b: string): number => {
    return a > b ? 1 : a < b ? -1 : 0
  }
  const compareDate = (a: Date, b: Date): number => {
    return a > b ? 1 : a < b ? -1 : 0
  }
  return courseList.value
    .sort((a: Course, b: Course) => {
      switch (orderBy.value) {
        case 'id':
          return compareStr(a.id.toLowerCase(), b.id.toLowerCase())
        case 'title':
          return compareStr(a.title.toLowerCase(), b.title.toLowerCase())
        case 'description':
          return compareStr(a.description.toLowerCase(), b.description.toLowerCase())
        case 'startsAt':
          return compareDate(a.startsAt, b.startsAt)
        default:
          return 0
      }
    })
    .filter((v) => {
      switch (filterBy.value) {
        case 'title':
          return v.title.toLowerCase().includes(fv)
        case 'description':
          return v.description.toLowerCase().includes(fv)
        case 'keywords':
          return v.keywords.some((w) => w.toLowerCase().includes(fv))
      }
    })
})

const currentPage = ref<number>(0)
const totalPages = ref<number>(1)
const pageLimit = 100

async function updateCourseList() {
  try {
    const data = await CourseGetPaged(currentPage.value + 1, pageLimit)
    courseList.value = [
      ...new Map([...courseList.value, ...data.courses].map((c) => [c.id, c])).values(),
    ]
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

const scrollView = useTemplateRef('scroll-view')
useInfiniteScroll(
  scrollView,
  () => {
    updateCourseList()
  },
  {
    distance: pageLimit,
    canLoadMore: () => currentPage.value < totalPages.value,
  },
)
</script>

<template>
  <h1>Course Management</h1>
  <dl class="flex-row dark-bg">
    <div>
      <dt>Order by:</dt>
      <dd>
        <select v-model="orderBy">
          <option value="id">Default</option>
          <option value="startsAt">Start date</option>
          <option value="title">Title</option>
          <option value="description">Description</option>
        </select>
      </dd>
    </div>
    <div>
      <dt>Filter by:</dt>
      <dd>
        <select v-model="filterBy">
          <option value="title">Title</option>
          <option value="description">Description</option>
          <option value="keywords">Keywords</option>
        </select>
      </dd>
    </div>
    <div>
      <dt>Search:</dt>
      <dd><input type="search" v-model="filterValue" /></dd>
    </div>
    <div class="spacer"></div>
    <button @click="router.back()">Go back</button>
  </dl>
  <div class="scroll-view flex-col" ref="scroll-view">
    <CourseItem
    class="item"
    v-for="c in preparedList"
    :key="c.id"
    :id="c.id"
    :title="c.title"
    :description="c.description"
    :keywords="c.keywords"
    :starts-at="c.startsAt"
    :ends-at="c.endsAt"
    :managers="c.managers"
    />
  </div>
</template>

<style lang="css" scoped>
h1 {
  border-radius: 0;
  margin-bottom: 1rem;
}

.flex-row {
  gap: 0.5rem;
  margin: 0 0.5rem;
  padding: 0.2rem;
  justify-content: space-evenly;

}

.spacer {
  flex: auto;
}

.flex-col .item {
  min-width: 0;
}
</style>
