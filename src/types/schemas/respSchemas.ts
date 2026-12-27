import { nonnegative, z } from 'zod'
import {
  CourseNormSchema,
  CourseWireSchema,
  TaskNormSchema,
  TaskWireSchema,
} from '@/types/schemas/entitiesSchemas'

export const ResponseCourseGetPagedWireSchema = z.object({
  courses: z.array(CourseWireSchema),
  current_page: z.number().int().nonnegative(),
  total_pages: z.number().int().nonnegative(),
})

export const ResponseCourseGetPagedNormSchema = ResponseCourseGetPagedWireSchema.transform(
  (raw) => ({
    courses: raw.courses ? raw.courses.map((c) => CourseNormSchema.parse(c)) : [],
    currentPage: raw.current_page,
    totalPages: raw.total_pages,
  }),
)

export const ResponseTaskGetPagedWireSchema = z.object({
  tasks: z.array(TaskWireSchema).nullable(),
  current_page: z.number().int().nonnegative(),
  total_pages: z.number().int().nonnegative(),
})

export const ResponseTaskGetPagedNormSchema = ResponseTaskGetPagedWireSchema.transform((raw) => ({
  tasks: raw.tasks ? raw.tasks.map((c) => TaskNormSchema.parse(c)) : [],
  currentPage: raw.current_page,
  totalPages: raw.total_pages,
}))

export const ResponseAuthLoginWireSchema = z.object({
  account_id: z.string(),
  name: z.string(),
  role: z.string(),
})

export const ResponseAuthLoginNormSchema = ResponseAuthLoginWireSchema.transform((raw) => ({
  id: raw.account_id,
  name: raw.name,
  role: raw.role,
}))
