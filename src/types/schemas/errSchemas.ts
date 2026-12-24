import { z } from 'zod'

export const ApiErrorBodySchema = z
  .object({
    err_tag: z.string().min(1),
    err_msg: z.string().min(1),
  })
  .transform((raw) => ({
    tag: raw.err_tag,
    msg: raw.err_msg,
  }))
