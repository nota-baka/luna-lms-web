import type {
  AccountExtendedNormSchema,
  AccountSchema,
  CourseNormSchema,
  TaskNormSchema,
} from '@/types/schemas/entitiesSchemas'
import { z } from 'zod'

export type Course = z.infer<typeof CourseNormSchema>
export type Account = z.infer<typeof AccountSchema>
export type Task = z.infer<typeof TaskNormSchema>
export type AccountExtended = z.infer<typeof AccountExtendedNormSchema>
