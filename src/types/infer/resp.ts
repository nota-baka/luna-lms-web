import { z } from 'zod'
import type {
  ResponseAuthLoginNormSchema,
  ResponseCourseGetPagedNormSchema,
} from '@/types/schemas/respSchemas'

export type ResponseCourseGetPaged = z.infer<typeof ResponseCourseGetPagedNormSchema>
export type ResponseAuthLogin = z.infer<typeof ResponseAuthLoginNormSchema>
