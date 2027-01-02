import z from 'zod'
import {
  RequestAccountCreateSchema,
  RequestAccountModifySchema,
  RequestAuthLoginSchema,
  RequestCourseCreateSchema,
  RequestCourseModifySchema,
} from '../schemas/reqSchemas'

export type RequestAuthLogin = z.infer<typeof RequestAuthLoginSchema>
export type RequestAccountCreate = z.infer<typeof RequestAccountCreateSchema>
export type RequestAccountModify = z.infer<typeof RequestAccountModifySchema>
export type RequestCourseCreate = z.infer<typeof RequestCourseCreateSchema>
export type RequestCourseModify = z.infer<typeof RequestCourseModifySchema>
