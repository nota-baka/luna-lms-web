import z from 'zod'

export const RequestAuthLoginSchema = z.object({
  email: z.string(),
  password: z.string(),
})
