type Json = Record<string, unknown>;

const request = async <T>(method: string, url: string, body?: Json): Promise<T> => {
  const response = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    throw new Error(method + ' ' + url + ' failed with ' + response.status);
  }
  return response.status === 204 ? (undefined as T) : ((await response.json()) as T);
};

export const http = {
  get: <T>(url: string) => request<T>('GET', url),
  post: <T>(url: string, body: Json) => request<T>('POST', url, body),
  put: <T>(url: string, body: Json) => request<T>('PUT', url, body),
  delete: (url: string) => request<void>('DELETE', url),
};
