import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import BookForm from "@/components/BookForm";
import { api, ApiError } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { AuthUser, Flight } from "@/lib/types";

type Props = {
  params: Promise<{ id: string }>;
};

// This component handles URL params inside Suspense.
async function FlightRoute({ params }: Props) {
  const { id } = await params;

  if (!/^\d+$/.test(id) || Number(id) <= 0) {
    notFound();
  }

  return <FlightDetails id={id} />;
}

// This component handles API and user data inside Suspense.
async function FlightDetails({ id }: { id: string }) {
  let flight: Flight;

  try {
    flight = await api<Flight>(`/flights/${id}`);
  } catch (err) {
    if (err instanceof ApiError && (err.status === 404 || err.status === 400)) {
      notFound();
    }
    throw err;
  }

  let user: AuthUser | null = null;

  try {
    user = await getCurrentUser();
  } catch {
    // Show flight details even if fetching the user fails.
  }

  const soldOut = flight.seats_available === 0;

  return (
    <main className="mx-auto max-w-2xl p-6">
      <Link href="/flights" className="text-sm underline">
        ← All flights
      </Link>

      <h1 className="mt-4 text-3xl font-semibold">
        {flight.origin} → {flight.destination}
      </h1>

      <dl className="mt-6 space-y-3">
        <div className="flex justify-between border-b pb-2">
          <dt className="opacity-70">Departure</dt>
          <dd>{formatDateTime(flight.departure_time)}</dd>
        </div>

        <div className="flex justify-between border-b pb-2">
          <dt className="opacity-70">Price</dt>
          <dd className="font-medium">{formatPrice(flight.price)}</dd>
        </div>

        <div className="flex justify-between border-b pb-2">
          <dt className="opacity-70">Seats left</dt>
          <dd>{soldOut ? "Sold out" : flight.seats_available}</dd>
        </div>
      </dl>

      {user ? (
        <BookForm flightId={flight.id} soldOut={soldOut} />
      ) : (
        <Link
          href={`/login?next=${encodeURIComponent(`/flights/${flight.id}`)}`}
          className="mt-6 inline-block rounded border px-4 py-2"
        >
          Log in to book
        </Link>
      )}
    </main>
  );
}

// Keep the page itself synchronous.
// Both params and API data are accessed inside Suspense.
export default function FlightPage({ params }: Props) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-2xl p-6">Loading flight details...</main>
      }
    >
      <FlightRoute params={params} />
    </Suspense>
  );
}
