import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { getCurrentUser } from "../lib/auth";
import type { AuthUser } from "../lib/types";

export default async function Header() {
  let user: AuthUser | null = null;
  try {
    user = await getCurrentUser();
  } catch {
    // API band ho to header logged-out dikhaye, page apna error khud dikhayega
  }

  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-4xl items-center justify-between p-4">
        <Link href="/flights" className="font-semibold">
          ✈ Flight Booking
        </Link>
        <div className="flex items-center gap-4 text-sm">
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <form action={logout}>
                <button type="submit" className="underline">
                  Log out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login">Log in</Link>
              <Link href="/signup">Sign up</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
