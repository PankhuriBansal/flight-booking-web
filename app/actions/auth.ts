"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { api, ApiError, TOKEN_COOKIE } from "../lib/api";
import type { AuthResponse, FormState } from "../lib/types";
import { safeNext } from "../lib/redirect";

async function setSession(token: string): Promise<void> {
  const store = await cookies();
  store.set(TOKEN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60, // JWT ke 1 ghante ke expiry se match
  });
}

function toFieldErrors(err: ApiError): Record<string, string> | undefined {
  if (!err.errors?.length) return undefined;
  return Object.fromEntries(err.errors?.map((e) => [e.field, e.message]));
}

export async function login(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const next = safeNext(String(formData.get("next") ?? ""));
  let result: AuthResponse;
  try {
    result = await api<AuthResponse>("/auth/login", {
      method: "POST",
      body: { email, password },
    });
  } catch (err) {
    if (err instanceof ApiError) {
      const fieldErrors = toFieldErrors(err);
      return {
        error: fieldErrors ? undefined : err.message,
        fieldErrors,
        values: { email },
      };
    }
    throw err;
  }
  await setSession(result.token);
  redirect(next);
}

export async function signup(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const name = String(formData?.get("name") ?? "").trim();
  const email = String(formData?.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  const next = safeNext(String(formData.get("next") ?? ""));
  let result: AuthResponse;
  try {
    result = await api<AuthResponse>("/auth/signup", {
      method: "POST",
      body: { name, email, password },
    });
  } catch (err) {
    if (err instanceof ApiError) {
      const fieldErrors = toFieldErrors(err);
      return {
        error: fieldErrors ? undefined : err.message,
        fieldErrors,
        values: { name, email },
      };
    }
    throw err;
  }
  await setSession(result.token);
  redirect(next);
}

export async function logout(): Promise<void> {
  (await cookies()).delete(TOKEN_COOKIE);
  redirect("/login");
}
