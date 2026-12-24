<script setup lang="ts">
import type { Course } from '@/types/infer/entities.ts'
import { computed, ref } from 'vue'
import CourseItem from './CourseItem.vue'
import { CourseGetPaged } from '@/api.ts'
import { ApiError } from '@/types/infer/errs.ts'

// const sortCourses = (c1: Course, c2: Course) => {
//   const d1 = new Date(c1.startsAt)
//   const d2 = new Date(c2.startsAt)
//   if (d1 < d2) return -1
//   if (d1 > d2) return 1
//   return 0
// }

const courseList = ref<Course[]>([])

// const pastCourses = computed(() => {
//   return courseList.value
//     .filter((c) => c.endsAt && new Date(c.endsAt) < new Date())
//     .sort(sortCourses)
// })

// const currentCourses = computed() => {
//   return courseList.value
//     .filter((c) => c.startsAt)
// }

async function updateCourseList() {
  try {
    const data = await CourseGetPaged(1)
    courseList.value = data.courses
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown error')
    }
  }
}
</script>

<template>
  <div>
    <div class="courses-grid">
      <CourseItem
        v-for="course in courseList"
        :key="course.id"
        :id="course.id"
        :title="course.title"
        :description="course.description"
        :keywords="course.keywords"
        :startsAt="course.startsAt"
        :endsAt="course.endsAt ?? undefined"
      />
    </div>
    <button @click="updateCourseList">BIG BUTTON</button>
  </div>
</template>

<style lang="css" scoped>
.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
</style>
