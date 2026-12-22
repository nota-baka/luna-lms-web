import { z } from 'zod'
import type { ResponseCourseGetPagedNormSchema } from '@/types/schemas/respSchemas'

export type ResponseCourseGetPaged = z.infer<typeof ResponseCourseGetPagedNormSchema>
