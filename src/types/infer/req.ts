import z from 'zod'
import {
  RequestAccountCreateWireSchema,
  RequestAccountModifyWireSchema,
  RequestAuthLoginSchema,
} from '../schemas/reqSchemas'

export type RequestAuthLogin = z.infer<typeof RequestAuthLoginSchema>
export type RequestAccountCreate = z.infer<typeof RequestAccountCreateWireSchema>
export type RequestAccountModify = z.infer<typeof RequestAccountModifyWireSchema>
