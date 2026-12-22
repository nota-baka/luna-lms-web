import { z } from 'zod'
import type { CourseNormSchema } from '@/types/schemas/entitiesSchemas'

export type Course = z.infer<typeof CourseNormSchema>
