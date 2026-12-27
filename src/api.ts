import type {
  ResponseAuthLogin,
  ResponseCourseGetPaged,
  ResponseTaskGetPaged,
} from '@/types/infer/resp'
import {
  ResponseAuthLoginNormSchema,
  ResponseCourseGetPagedNormSchema,
  ResponseTaskGetPagedNormSchema,
} from '@/types/schemas/respSchemas'
import { ApiErrorBodySchema } from '@/types/schemas/errSchemas'
import { ApiError } from '@/types/infer/errs'
import z from 'zod'
import type { RequestAuthLogin } from './types/infer/req'

const BASE_URL = 'http://localhost:8080/api/v1'

// Asynchronous request helper function
export async function request<T>(
  url: string,
  init?: RequestInit,
  schema?: z.ZodType<T>,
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

  if (schema === undefined) {
    return undefined as T
  }

  const result = schema.safeParse(parsedJson)
  if (!result.success) {
    throw new Error(`Response schema mismatch for ${url}: ${result.error.message}`)
  }

  return result.data
}

// Requester: login
export async function AuthLogin(payload: RequestAuthLogin): Promise<ResponseAuthLogin> {
  return request<ResponseAuthLogin>(
    `${BASE_URL}/auth/login`,
    { method: 'POST', credentials: 'include', body: JSON.stringify(payload) },
    ResponseAuthLoginNormSchema,
  )
}

// Requester: logout
export async function AuthLogout(): Promise<undefined> {
  return request<undefined>(`${BASE_URL}/auth/logout`, { method: 'POST', credentials: 'include' })
}

// Requester: get courses paged
export async function CourseGetPaged(
  currentPage: number,
  pageLimit: number = 100,
): Promise<ResponseCourseGetPaged> {
  return request<ResponseCourseGetPaged>(
    `${BASE_URL}/course/get/paged?page_number=${currentPage}&page_limit=${pageLimit}`,
    { method: 'GET', credentials: 'include' },
    ResponseCourseGetPagedNormSchema,
  )
}

// Requester: get tasks paged
export async function TaskGetPaged(
  courseId: string,
  currentPage: number,
  pageLimit: number = 100,
): Promise<ResponseTaskGetPaged> {
  return request<ResponseTaskGetPaged>(
    `${BASE_URL}/course/${courseId}/task/get/paged?page_number=${currentPage}&page_limit=${pageLimit}`,
    { method: 'GET', credentials: 'include' },
    ResponseTaskGetPagedNormSchema,
  )
}

// export interface ResponseCourseParticipantsGetPaged {
//   accounts: CourseParticipant[]
//   currentPage: number
//   totalPages: number
// }

// // // Course participants get paged requester
// export async function CourseParticipantsGetPaged(courseId: string, currentPage: number, pageLimit: number): Promise<ResponseCourseParticipantsGetPaged> {
//   return request<ResponseCourseParticipantsGetPaged>(`${BASE_URL}/course/${courseId}/participants/get/paged?page_number=${currentPage}&page_limit=${pageLimit}`, {
//     method: 'GET',
//     credentials: 'include',
//   })
// }
