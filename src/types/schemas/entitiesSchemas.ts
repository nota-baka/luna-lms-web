import { z } from 'zod'

export const CourseWireSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  keywords: z.array(z.string()),
  starts_at: z.string().transform((val) => new Date(val)),
  ends_at: z.string().nullable().optional().transform((val) => (val ? new Date(val) : undefined)),
  course_managers: z.array(z.string()).nullable().optional(),
})

export const CourseNormSchema = CourseWireSchema.transform((raw) => ({
  id: raw.id,
  title: raw.title,
  description: raw.description,
  keywords: raw.keywords,
  startsAt: raw.starts_at,
  endsAt: raw.ends_at,
  managers: raw.course_managers,
}))
