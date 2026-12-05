"use client";
import { useEffect } from "react";
export default function FlightsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, []);

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h2 className="text-lg font-semibold">Seomthing went wrong</h2>
      <p className="mt-2 text-sm">
        We couldn&apos;t load the flights. Please try again.
      </p>
      <button onClick={reset} className="mt-4 rounded border px-3 py-1">
        Try Again
      </button>
    </main>
  );
}
