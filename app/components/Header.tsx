import { Suspense } from "react";
import Link from "next/link";
import { getCurrentUser } from "../lib/auth";

async function HeaderContent() {
  const user = await getCurrentUser(); // yahi fetch karta hai

  return (
    <>
      {/* tumhara existing Header ka JSX yahan aayega (user ke hisaab se links/logout) */}
      <nav className="flex items-center gap-4">
        <Link href="/">Home</Link>
        {user ? <span>{user.name}</span> : <Link href="/login">Log in</Link>}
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
