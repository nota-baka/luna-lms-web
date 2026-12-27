import { z } from 'zod'
import type {
  ResponseAuthLoginNormSchema,
  ResponseCourseGetPagedNormSchema,
  ResponseTaskGetPagedNormSchema,
} from '@/types/schemas/respSchemas'

export type ResponseAuthLogin = z.infer<typeof ResponseAuthLoginNormSchema>
export type ResponseCourseGetPaged = z.infer<typeof ResponseCourseGetPagedNormSchema>
export type ResponseTaskGetPaged = z.infer<typeof ResponseTaskGetPagedNormSchema>
