import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm opacity-70">
        We couldn&apos;t find what you were looking for{" "}
      </p>
      <Link href="/flights" className="mt-4 inline-block underline">
        Back To flights
      </Link>
    </main>
  );
}
