const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL ?? ""

export type ApiClientOptions = RequestInit & {
  token?: string
}

export async function apiClient<TResponse>(path: string, options: ApiClientOptions = {}): Promise<TResponse> {
  const { token, headers, ...requestOptions } = options

  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...requestOptions,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
  })

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }

  return response.json() as Promise<TResponse>
}

// TODO: Integrasi BE Golang

