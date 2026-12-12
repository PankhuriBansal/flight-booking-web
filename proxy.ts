import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Sirf "optimistic" check: cookie hai ya nahi.
// Asli check server code mein hota hai (requireUser, aur API ka 401).
// Cookie ka naam wahi hai jo lib/api.ts ke TOKEN_COOKIE mein hai.
export function proxy(request: NextRequest) {
  if (!request.cookies.has("token")) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set(
      "next",
      request.nextUrl.pathname + request.nextUrl.search,
    );
    return NextResponse.redirect(loginUrl);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/bookings/:path*"],
};
