import {
  AccountExtendedNormSchema,
  AccountExtendedWireSchema,
  CourseNormSchema,
  CourseWireSchema,
  TaskNormSchema,
  TaskWireSchema,
} from '@/types/schemas/entitiesSchemas'
import { nonnegative, z } from 'zod'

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
  tasks: raw.tasks ? raw.tasks.map((t) => TaskNormSchema.parse(t)) : [],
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

export const ResponseAccountCreateWireSchema = z.object({
  account_id: z.string(),
})

export const ResponseAccountCreateNormSchema = ResponseAccountCreateWireSchema.transform((raw) => ({
  accountId: raw.account_id,
}))

export const ResponseAccountGetPagedWireSchema = z.object({
  accounts: z.array(AccountExtendedWireSchema),
  current_page: z.number().int().nonnegative(),
  total_pages: z.number().int().nonnegative(),
  total_count: z.number().int().nonnegative(),
})

export const ResponseAccountGetPagedNormSchema = ResponseAccountGetPagedWireSchema.transform(
  (raw) => ({
    accounts: raw.accounts ? raw.accounts.map((a) => AccountExtendedNormSchema.parse(a)) : [],
    currentPage: raw.current_page,
    totalPages: raw.total_pages,
    totalCount: raw.total_count,
  }),
)

export const ResponseCourseCreateWireSchema = z.object({
  course_id: z.string(),
})

export const ResponseCourseCreateNormSchema = ResponseCourseCreateWireSchema.transform((raw) => ({
  courseId: raw.course_id,
}))
