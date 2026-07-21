/**
 * Base URL for the API. Point this at a real backend later via env var,
 * e.g. NEXT_PUBLIC_API_BASE_URL=https://api.dynamicphotovideo.com
 * When empty, requests hit the local Next.js route handlers under /api.
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function apiUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${API_BASE_URL}${path}`;
}

export async function fetcher<T>(path: string): Promise<T> {
  const res = await fetch(apiUrl(path));

  if (!res.ok) {
    throw new ApiError(
      `Request to ${path} failed with status ${res.status}`,
      res.status
    );
  }

  return res.json() as Promise<T>;
}

export async function postJson<TResponse, TBody = unknown>(
  path: string,
  body: TBody
): Promise<TResponse> {
  const res = await fetch(apiUrl(path), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = (await res.json().catch(() => ({}))) as TResponse;

  if (!res.ok) {
    throw new ApiError(
      (data as { error?: string })?.error ?? "Request failed",
      res.status
    );
  }

  return data;
}
