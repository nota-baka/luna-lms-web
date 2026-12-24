<script setup lang="ts">
import type { Course } from '@/types/infer/entities.ts'
import { computed, ref } from 'vue'
import CourseItem from './CourseItem.vue'
import { CourseGetPaged } from '@/api.ts'
import { ApiError } from '@/types/infer/errs.ts'

const courseList = ref<Course[]>([])

const sortCourses = (c1: Course, c2: Course) => {
  const t1 = c1.startsAt.getTime()
  const t2 = c2.startsAt.getTime()
  if (t1 < t2) return 1
  if (t1 > t2) return -1
  return 0
}

const upcomingCourses = computed(() => {
  const now = Date.now()
  return courseList.value.filter((c) => c.startsAt.getTime() > now).sort(sortCourses)
})
const currentCourses = computed(() => {
  const now = Date.now()
  return courseList.value
    .filter((c) => c.startsAt.getTime() <= now && (!c.endsAt || c.endsAt.getTime() >= now))
    .sort(sortCourses)
})
const pastCourses = computed(() => {
  const now = Date.now()
  return courseList.value.filter((c) => c.endsAt && c.endsAt.getTime() < now).sort(sortCourses)
})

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
  <div class="root">
    <button @click="updateCourseList">BIG BUTTON</button>
    <section>
      <h2>Current courses</h2>
      <div class="courses-grid">
        <CourseItem
          v-for="course in currentCourses"
          :key="course.id"
          :id="course.id"
          :title="course.title"
          :description="course.description"
          :keywords="course.keywords"
          :startsAt="course.startsAt"
          :endsAt="course.endsAt"
        />
      </div>
    </section>
    <section>
      <h2>Upcoming courses</h2>
      <div class="courses-grid">
        <CourseItem
          v-for="course in upcomingCourses"
          :key="course.id"
          :id="course.id"
          :title="course.title"
          :description="course.description"
          :keywords="course.keywords"
          :startsAt="course.startsAt"
          :endsAt="course.endsAt"
        />
      </div>
    </section>
    <section>
      <h2>Past courses</h2>
      <div class="courses-grid">
        <CourseItem
          v-for="course in pastCourses"
          :key="course.id"
          :id="course.id"
          :title="course.title"
          :description="course.description"
          :keywords="course.keywords"
          :startsAt="course.startsAt"
          :endsAt="course.endsAt"
        />
      </div>
    </section>
  </div>
</template>

<style lang="css" scoped>
.root {
  border: var(--border-width) solid var(--color-border);
}
section {
  margin-bottom: 1rem;
  border-top: var(--border-width) solid var(--color-border);
}
section h2 {
  margin: 1rem;
  color: var(--color-text);
}
.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
</style>
