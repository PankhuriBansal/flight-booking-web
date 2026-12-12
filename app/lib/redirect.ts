export function safeNext(value: string | undefined): string {
  const fallback = "/flights";

  if (!value) return fallback;
  if (!value.startsWith("/")) return fallback;
  if (value.startsWith("//") || value.startsWith("/\\")) return fallback;
  if (value.startsWith("/login") || value.startsWith("/signup"))
    return fallback;
  return value
}
