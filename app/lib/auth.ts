import "server-only";
import { cache } from "react";
import { api, ApiError } from "./api";
import type { AuthUser } from "./types";

// Ek request mein kitni bhi baar bulao, API call ek hi baar hogi (React cache)
export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  try {
    return await api<AuthUser>("/auth/me", { auth: true });
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      return null;
    }
    throw err;
  }
});
