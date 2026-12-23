<script setup lang="ts">
import type { Course } from '@/types/infer/entities.ts';
import { ref } from 'vue';
import CourseItem from './CourseItem.vue';
import { CourseGetPaged } from '@/api.ts';
import { ApiError } from '@/types/infer/errs.ts';

const courseList = ref<Course[]>([])

async function updateCourseList() {
  try {
    const data = await CourseGetPaged(1)
    courseList.value = data.courses
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert("Unknown error")
    }
  }
}

</script>

<template>
  <div>
    <div class="courses-grid">
      <CourseItem v-for="course in courseList" :key="course.id" :id="course.id" :title="course.title" :description="course.description" :keywords="course.keywords" :startsAt="course.startsAt" :endsAt="course.endsAt ?? undefined"/>
    </div>
    <button @click="updateCourseList">
      BIG BUTTON
    </button>
  </div>
</template>

<style lang="css" scoped>
.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1rem;
}
</style>
