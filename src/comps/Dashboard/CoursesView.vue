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
      alert("Unknown error")
      console.log(err)
    }
  }
}

</script>

<template>
  <div class="courses-flex">
    <CourseItem v-for="course in courseList" :key="course.id" :id="course.id" :title="course.title" :description="course.description" :keywords="course.keywords" :startsAt="course.startsAt" :endsAt="course.endsAt"/>
  </div>
  <button @click="updateCourseList">
    BIG BUTTON
  </button>
</template>

<style lang="css" scoped>
.courses-flex {
  display: flexbox
}
</style>
