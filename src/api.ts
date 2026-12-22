import type { Course } from "@/types/infer/entities"
import type { ResponseCourseGetPaged } from "@/types/infer/resp"
import { ResponseCourseGetPagedNormSchema } from "@/types/schemas/respSchemas"
import { ApiErrorBodySchema } from "@/types/schemas/errSchemas"
import { ApiError } from "@/types/infer/errs"

const BASE_URL = 'http://localhost:8080/api/v1'

export interface Account {
  id: string
  name: string
  email: string
  role: string
}

export interface AuthLoginPayload {
  email: string
  password: string
}

// TODO: Remove EmptyResponse
export interface EmptyResponse {}

// Asynchronous request helper function
export async function request<T>(
  url: string,
  init?: RequestInit,
  schema?: z.ZodType<T>
): Promise<T> {
  // Make request
  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  })

  // If empty body
  if (response.status === 204) {
    return undefined as T
  }

  // Getting raw text from response body
  const raw = await response.text().catch(() => '')
  let parsedJson: unknown = undefined

  // Attempting to parse JSON
  if (raw.length > 0) {
    try {
      parsedJson = JSON.parse(raw)
    } catch {
      parsedJson = undefined
    }
  }

  if (!response.ok) {
    const errParsed = ApiErrorBodySchema.safeParse(parsedJson)
    if (errParsed.success) {
      throw new ApiError({
        status: response.status,
        tag: errParsed.data.tag,
        msg: errParsed.data.msg,
      })
    }

    throw new ApiError({
      status: response.status,
      tag: 'unknown_error',
      msg: response.statusText || `Unknown error, status: ${response.status}`,
    })
  }

  const result = schema.safeParse(parsedJson)
  if (!result.success) {
    throw new Error(`Response schema mismatch for ${url}: ${result.error.message}`)
  }

  return result.data
}

// Login requester
export async function AuthLogin(payload: AuthLoginPayload): Promise<Account> {
  return request<Account>(`${BASE_URL}/auth/login`, {
    method: 'POST',
    credentials: 'include',
    body: JSON.stringify(payload),
  })
}

// Logout requester
export async function AuthLogout(): Promise<EmptyResponse> {
  return request<EmptyResponse>(`${BASE_URL}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  })
}
