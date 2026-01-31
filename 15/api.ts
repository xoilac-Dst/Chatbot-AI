interface ApiResponse<T> {
  data: T
  status: number
  statusText: string
  headers: Headers
}

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'


export const createRestClient = (baseUrl: string) => {
  const request = async <T>(
    method: HttpMethod,
    endpoint: string,
    body?: any
  ): Promise<ApiResponse<T>> => {
    const url = `${baseUrl}${endpoint}`
    const options: RequestInit = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    }

    if (body) {
      options.body = JSON.stringify(body)
    }

    const response = await fetch(url, options)

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data: T = await response.json()

    return {
      data,
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    }
  }

  return {
    get: <T>(endpoint: string) => request<T>('GET', endpoint),
    post: <T>(endpoint: string, body: any) => request<T>('POST', endpoint, body),
    put: <T>(endpoint: string, body: any) => request<T>('PUT', endpoint, body),
    patch: <T>(endpoint: string, body: any) => request<T>('PATCH', endpoint, body),
    delete: <T>(endpoint: string) => request<T>('DELETE', endpoint),
  }
}

