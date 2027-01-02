<script setup lang="ts">
import { CourseCreate, CourseDelete, CourseGetPaged, CourseModify, CourseRestore } from '@/api'
import { zeroTimeIso } from '@/helpers'
import type { Course } from '@/types/infer/entities'
import { ApiError } from '@/types/infer/errs'
import type { RequestCourseCreate, RequestCourseModify } from '@/types/infer/req'
import { useInfiniteScroll } from '@vueuse/core'
import { computed, ref, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import CourseEditor from './CourseEditor.vue'
import CourseItem from './CourseItem.vue'

const router = useRouter()

const courseList = ref<Course[]>([])

const orderBy = ref<string>('startsAt')
const filterBy = ref<string>('title')
const filterValue = ref<string>('')

const isSubmitting = ref<boolean>(false)

const editorDialog = useTemplateRef<HTMLDialogElement>('editor-dialog')
const isEditorOpen = ref<boolean>(false)
const editedCourse = ref<Course | null>(null)

const preparedList = computed<Course[]>(() => {
  const fv = filterValue.value.trim().toLowerCase()
  const compareStr = (a: string, b: string): number => {
    return a > b ? 1 : a < b ? -1 : 0
  }
  const compareDate = (a: Date, b: Date): number => {
    return a > b ? 1 : a < b ? -1 : 0
  }
  return [...courseList.value]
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

function openEditor(course?: Course) {
  editedCourse.value = course ?? null
  isEditorOpen.value = true
  if (!editorDialog.value?.open) {
    editorDialog.value?.showModal()
  }
}

function onDialogClick(e: MouseEvent) {
  const dialog = editorDialog.value
  if (!dialog) {
    return
  }
  const rect = dialog.getBoundingClientRect()
  const isOutside =
    e.clientX < rect.left ||
    e.clientX > rect.right ||
    e.clientY < rect.top ||
    e.clientY > rect.bottom
  if (isOutside) {
    dialog.close()
  }
}

function onEditorClosed() {
  isEditorOpen.value = false
  editedCourse.value = null
}

async function createCourse(course: {
  title: string
  description: string
  keywords: string[]
  startsAt: Date
  endsAt?: Date
}) {
  try {
    const payload: RequestCourseCreate = {
      title: course.title,
      description: course.description,
      keywords: course.keywords,
      starts_at: course.startsAt.toISOString(),
      ends_at: course.endsAt ? course.endsAt.toISOString() : undefined,
    }
    const data = await CourseCreate(payload)
    const newCourse: Course = {
      id: data.courseId,
      title: course.title,
      description: course.description,
      keywords: course.keywords,
      startsAt: course.startsAt,
      endsAt: course.endsAt,
      isDeleted: false,
    }
    courseList.value.push(newCourse)
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown error')
    }
  }
  editorDialog.value?.close()
}

async function modifyCourse(course: {
  id: string
  title?: string
  description?: string
  keywords?: string[]
  startsAt?: Date
  endsAt?: Date | null
  managers?: string[]
}) {
  try {
    const payload: RequestCourseModify = {
      title: course.title,
      description: course.description,
      keywords: course.keywords,
      starts_at: course.startsAt ? course.startsAt.toISOString() : undefined,
      ends_at: course.endsAt
        ? course.endsAt.toISOString()
        : course.endsAt === null
          ? zeroTimeIso
          : undefined,
    }
    await CourseModify(course.id, payload)
    const index = courseList.value.findIndex((item) => item.id === course.id)
    if (index === -1 || !courseList.value[index]) return
    const old = courseList.value[index]
    old.title = course.title ?? old.title
    old.description = course.description ?? old.description
    old.keywords = course.keywords ?? old.keywords
    old.startsAt = course.startsAt ?? old.startsAt
    old.endsAt = course.endsAt ? course.endsAt : course.endsAt === null ? undefined : old.endsAt
    courseList.value[index] = old
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown error')
    }
  }
  editorDialog.value?.close()
}

async function deleteCourse(id: string) {
  try {
    await CourseDelete(id)
    const index = courseList.value.findIndex((item) => item.id === id)
    if (index === -1 || !courseList.value[index]) return
    courseList.value[index].isDeleted = true
  } catch (err) {
    if (err instanceof ApiError) {
      alert(err.message)
    } else {
      console.log(err)
      alert('Unknown error')
    }
  }
}

async function restoreCourse(id: string) {
  try {
    await CourseRestore(id)
    const index = courseList.value.findIndex((item) => item.id === id)
    if (index === -1 || !courseList.value[index]) return
    courseList.value[index].isDeleted = false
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
    <button @click="openEditor()">New course</button>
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
      :is-deleted="c.isDeleted"
      @edit="openEditor"
      @delete="deleteCourse"
      @restore="restoreCourse"
    />
  </div>
  <dialog ref="editor-dialog" @close="onEditorClosed" @click="onDialogClick">
    <CourseEditor
      v-if="isEditorOpen"
      :key="editedCourse?.id ?? 'new'"
      :id="editedCourse?.id"
      :title="editedCourse?.title"
      :description="editedCourse?.description"
      :keywords="editedCourse?.keywords"
      :starts-at="editedCourse?.startsAt"
      :ends-at="editedCourse?.endsAt"
      :is-submitting="isSubmitting"
      @create="createCourse"
      @edit="modifyCourse"
    />
  </dialog>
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

dialog {
  padding: 0;
  border: none;
  background: transparent;
  color: var(--color-text);
}

dialog::backdrop {
  background: color-mix(in srgb, var(--color-text) 30%, transparent);
}
</style>
