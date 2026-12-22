import z from 'zod'
import { RequestAuthLoginSchema } from '../schemas/reqSchemas'

export type RequestAuthLogin = z.infer<typeof RequestAuthLoginSchema>
