import { z } from 'zod'

export const CourseWireSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  keywords: z.array(z.string()),
  starts_at: z.iso.datetime({ offset: true }),
  ends_at: z.iso.datetime({ offset: true }).optional().nullable(),
  course_managers: z.array(z.string()).optional(),
})

export const CourseNormSchema = CourseWireSchema.transform((raw) => ({
  id: raw.id,
  title: raw.title,
  description: raw.description,
  keywords: raw.keywords,
  startsAt: new Date(raw.starts_at),
  endsAt: raw.ends_at ? new Date(raw.ends_at) : undefined,
  managers: raw.course_managers,
}))

export const AccountSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  role: z.string(),
})

export const TaskWireSchema = z.object({
  id: z.string(),
  title: z.string(),
  visible: z.boolean(),
  starts_at: z.iso.datetime({ offset: true }),
  ends_at: z.iso.datetime({ offset: true }).optional().nullable(),
  max_session_time: z.number().int().nonnegative().optional().nullable(),
})

export const TaskNormSchema = TaskWireSchema.transform((raw) => ({
  id: raw.id,
  title: raw.title,
  visible: raw.visible,
  startsAt: new Date(raw.starts_at),
  endsAt: raw.ends_at ? new Date(raw.ends_at) : undefined,
  maxSessionTime: raw.max_session_time,
}))

export const AccountExtendedWireSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.string(),
  role: z.string(),
  is_deleted: z.boolean(),
})

export const AccountExtendedNormSchema = AccountExtendedWireSchema.transform((raw) => ({
  id: raw.id,
  name: raw.name,
  email: raw.email,
  role: raw.role,
  isDeleted: raw.is_deleted,
}))
