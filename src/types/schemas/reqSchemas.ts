import z from 'zod'

export const RequestAuthLoginSchema = z.object({
  email: z.string(),
  password: z.string(),
})

export const RequestAccountCreateSchema = z.object({
  role: z.string(),
  name: z.string(),
  email: z.email(),
  password: z.string(),
})

export const RequestAccountModifySchema = z.object({
  role: z.string().optional(),
  name: z.string().optional(),
  email: z.email().optional(),
  password: z.string().optional(),
})

export const RequestCourseCreateSchema = z.object({
  title: z.string(),
  description: z.string(),
  keywords: z.array(z.string()),
  starts_at: z.iso.date(),
  ends_at: z.iso.date().optional(),
})

export const RequestCourseModifySchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  starts_at: z.iso.date().optional(),
  ends_at: z.iso.date().optional(),
})
