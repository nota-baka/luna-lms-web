import type {
  ResponseAccountGetPagedNormSchema,
  ResponseAuthLoginNormSchema,
  ResponseCourseGetPagedNormSchema,
  ResponseTaskGetPagedNormSchema,
} from '@/types/schemas/respSchemas'
import { z } from 'zod'

export type ResponseAuthLogin = z.infer<typeof ResponseAuthLoginNormSchema>
export type ResponseCourseGetPaged = z.infer<typeof ResponseCourseGetPagedNormSchema>
export type ResponseTaskGetPaged = z.infer<typeof ResponseTaskGetPagedNormSchema>
export type ResponseAccountGetPaged = z.infer<typeof ResponseAccountGetPagedNormSchema>
