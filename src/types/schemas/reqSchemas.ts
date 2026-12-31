import z from 'zod'

export const RequestAuthLoginSchema = z.object({
  email: z.string(),
  password: z.string(),
})

export const RequestAccountCreateWireSchema = z.object({
  role: z.string(),
  name: z.string(),
  email: z.email(),
  password: z.string(),
})

export const RequestAccountCreateNormSchema = RequestAccountCreateWireSchema.transform((raw) => ({
  role: raw.role,
  name: raw.name,
  email_address: raw.email,
  password: raw.password,
}))

export const RequestAccountModifyWireSchema = z.object({
  role: z.string().optional(),
  name: z.string().optional(),
  email: z.email().optional(),
  password: z.string().optional(),
})

export const RequestAccountModifyNormSchema = RequestAccountModifyWireSchema.transform((raw) => ({
  role: raw.role,
  name: raw.name,
  email_address: raw.email,
  password: raw.password,
}))
