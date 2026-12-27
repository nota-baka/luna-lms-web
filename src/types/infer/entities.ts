import { z } from 'zod'
import type {
  AccountSchema,
  CourseNormSchema,
  TaskNormSchema,
} from '@/types/schemas/entitiesSchemas'

export type Course = z.infer<typeof CourseNormSchema>
export type Account = z.infer<typeof AccountSchema>
export type Task = z.infer<typeof TaskNormSchema>
