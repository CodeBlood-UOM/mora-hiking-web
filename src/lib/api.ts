const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

// Keep the status code so a page can tell an expired login (401) from a full trip (409).
export class ApiError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
  }
}

export async function api<T>(
  path: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const res = await fetch(`${API_URL}/api/v1${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    // FastAPI can send several field errors. Show the first one with its field name.
    const issue = Array.isArray(err.detail) ? err.detail[0] : null;
    const field = issue?.loc?.slice(1).join(" ").replaceAll("_", " ");
    const message = issue
      ? [field, issue.msg].filter(Boolean).join(" — ")
      : err.detail;
    throw new ApiError(res.status, message ?? `Request failed (${res.status})`);
  }
  return res.json() as Promise<T>;
}
