import { Suspense } from "react";
import { redirect } from "next/navigation";
import SignupForm from "../components/SignupForm";
import { getCurrentUser } from "../lib/auth";
import { safeNext } from "../lib/redirect";

type SearchParams = Promise<{ next?: string | string[] }>;

export const metadata = { title: "Sign Up" };

async function SignupContent({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.next) ? sp.next[0] : sp.next;
  const next = safeNext(raw);

  const user = await getCurrentUser();
  if (user) {
    redirect(next);
  }

  return <SignupForm next={next} />;
}

export default function SignupPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <main className="mx-auto max-w-sm p-6">
      <h1 className="text-2xl font-semibold">Create an account</h1>
      <Suspense
        fallback={<p className="mt-6 text-sm opacity-70">Loading...</p>}
      >
        <SignupContent searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
