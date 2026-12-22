import { z } from 'zod'
import type { ResponseCourseGetPagedSchema } from '@/types/schemas/respSchemas'

export type ResponseCourseGetPaged = z.infer<typeof ResponseCourseGetPagedSchema>
