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

export interface EmptyResponse {}

// Asynchronous request helper function
export async function request<T>(url: string, init?: RequestInit): Promise<T> {
  // Make request
  const response = await fetch(url, {
    ...init,
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
  })

  // Check if request was successful
  if (!response.ok) {
    const errorBody = await response.text().catch(() => '')
    throw new Error(`HTTP ${response.status} ${response.statusText}: ${errorBody}`)
  }

  // If empty body
  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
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
