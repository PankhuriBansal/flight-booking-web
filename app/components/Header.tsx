import { Suspense } from "react";
import Link from "next/link";
import { getCurrentUser } from "../lib/auth";
import { logout } from "../actions/auth";

async function HeaderContent() {
  const user = await getCurrentUser(); // yahi fetch karta hai

  return (
    <>
      {/* tumhara existing Header ka JSX yahan aayega (user ke hisaab se links/logout) */}
      <nav aria-label="Main" className="flex items-center gap-4">
        <Link href="/">Home</Link>
        {user ? (
          <>
            <Link href="/bookings">My bookings</Link>
            <span>{user.name}</span>
            <form action={logout}>
              <button type="submit" className="underline">
                Log out
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login">Log in</Link>
            <Link href="/signup">Sign Up</Link>
          </>
        )}{" "}
      </nav>
    </>
  );
}

export default function Header() {
  return (
    <header className="h-14 border-b px-6 flex items-center">
      <Suspense fallback={null}>
        <HeaderContent />
      </Suspense>
    </header>
  );
}
