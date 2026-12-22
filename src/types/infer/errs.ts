import type z from "zod";
import type { ApiErrorBodySchema } from "../schemas/errSchemas";


export type ApiErrorBody = z.infer<typeof ApiErrorBodySchema>

export class ApiError extends Error {
  readonly status: number
  readonly tag: string

  constructor(params: { status: number; tag: string; msg: string }) {
    super(params.msg)
    this.name = "ApiError"
    this.status = params.status
    this.tag = params.tag
  }
}
