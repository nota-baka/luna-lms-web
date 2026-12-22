import { z } from 'zod'
import { CourseNormSchema, CourseWireSchema } from '@/types/schemas/entitiesSchemas'

export const ResponseCourseGetPagedWireSchema = z.object({
  courses: z.array(CourseWireSchema),
  current_page: z.number().int().nonnegative(),
  total_pages: z.number().int().nonnegative(),
})

export const ResponseCourseGetPagedNormSchema = ResponseCourseGetPagedWireSchema.transform((raw) => ({
  courses: raw.courses.map((c) => CourseNormSchema.parse(c)),
  currentPage: raw.current_page,
  totalPages: raw.total_pages,
}))
