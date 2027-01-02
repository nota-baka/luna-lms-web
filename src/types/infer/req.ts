import z from 'zod'
import {
  RequestAccountCreateSchema,
  RequestAccountModifySchema,
  RequestAuthLoginSchema,
  RequestCourseCreateWireSchema as RequestCourseCreateSchema,
} from '../schemas/reqSchemas'

export type RequestAuthLogin = z.infer<typeof RequestAuthLoginSchema>
export type RequestAccountCreate = z.infer<typeof RequestAccountCreateSchema>
export type RequestAccountModify = z.infer<typeof RequestAccountModifySchema>
export type RequestCourseCreate = z.infer<typeof RequestCourseCreateSchema>
