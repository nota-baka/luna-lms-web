import { z } from 'zod'
import type { AccountSchema, CourseNormSchema } from '@/types/schemas/entitiesSchemas'

export type Course = z.infer<typeof CourseNormSchema>
export type Account = z.infer<typeof AccountSchema>
