import "server-only";
import { cookies } from "next/headers";
import type { FieldError } from "./types.js";

export const TOKEN_COOKIE = "token";

export class ApiError extends Error {
  status: number;
  errors?: FieldError[];

  constructor(status: number, message: string, errors?: FieldError[]) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

function apiUrl(): string {
  const url = process.env.API_URL;
  if (!url) {
    throw new Error("API Url is not set (see .env.example)");
  }
  return url;
}

type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  auth?: boolean; // true ho to cookie se token lekar Bearer header lagata hai
};

// Express API ko server se call karne ka ek hi jagah
export async function api<T>(
  path: string,
  { method = "GET", body, auth = false }: ApiOptions = {},
): Promise<T> {
  const headers: Record<string, string> = {};
  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (auth) {
    const token = (await cookies()).get(TOKEN_COOKIE)?.value;
    if (!token) {
      throw new ApiError(401, "Not logged in");
    }
    headers.Authorization = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(`${apiUrl()}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });
  } catch {
    throw new ApiError(503, "Cannot reach the API. Is it running?");
  }
  const data: unknown = await res.json().catch(() => null);
  if (!res.ok) {
    const err = data as { message?: string; errors?: FieldError[] } | null;
    throw new ApiError(
      res.status,
      err?.message ?? `Request failed (${res.status})`,
      err?.errors,
    );
  }
  return data as T;
}
