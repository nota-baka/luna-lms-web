import z from 'zod'
import { RequestAccountModifyNormSchema, RequestAccountModifyWireSchema, RequestAuthLoginSchema } from '../schemas/reqSchemas'

export type RequestAuthLogin = z.infer<typeof RequestAuthLoginSchema>
export type RequestAccountModify = z.infer<typeof RequestAccountModifyWireSchema>
