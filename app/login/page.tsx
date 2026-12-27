import { Suspense } from "react";
import { redirect } from "next/navigation";
import LoginForm from "../components/LoginForm";
import { getCurrentUser } from "../lib/auth";
import { safeNext } from "../lib/redirect";

export const metadata = {title: "Log in"}

type SearchParams = Promise<{ next?: string | string[] }>;

async function LoginContent({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.next) ? sp.next[0] : sp.next;
  const next = safeNext(raw);

  const user = await getCurrentUser();
  if (user) {
    redirect(next);
  }

  return <LoginForm next={next} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="text-2xl font-semibold">Log In</h1>
      <Suspense
        fallback={<p className="mt-6 text-sm opacity-70">Loading...</p>}
      >
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
