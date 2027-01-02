import type {
  ResponseAccountCreateNormSchema,
  ResponseAccountGetPagedNormSchema,
  ResponseAuthLoginNormSchema,
  ResponseCourseCreateNormSchema,
  ResponseCourseGetPagedNormSchema,
  ResponseTaskGetPagedNormSchema,
} from '@/types/schemas/respSchemas'
import { z } from 'zod'

export type ResponseAuthLogin = z.infer<typeof ResponseAuthLoginNormSchema>
export type ResponseCourseGetPaged = z.infer<typeof ResponseCourseGetPagedNormSchema>
export type ResponseTaskGetPaged = z.infer<typeof ResponseTaskGetPagedNormSchema>
export type ResponseAccountCreate = z.infer<typeof ResponseAccountCreateNormSchema>
export type ResponseAccountGetPaged = z.infer<typeof ResponseAccountGetPagedNormSchema>
export type ResponseCourseCreate = z.infer<typeof ResponseCourseCreateNormSchema>
