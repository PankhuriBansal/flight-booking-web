"use client";

import { useActionState } from "react";
import { bookFlight } from "@/actions/booking";

export default function BookForm({
  flightId,
  soldOut,
}: {
  flightId: number;
  soldOut: boolean;
}) {
  const [state, formAction, pending] = useActionState(
    bookFlight.bind(null, flightId),
    undefined,
  );

  return (
    <form action={formAction} className="mt-6">
      <button
        type="submit"
        disabled={pending || soldOut}
        className="rounded border px-4 py-2 disabled:opacity-50"
      >
        {soldOut ? "Sold Out" : pending ? "Booking..." : "Book this flight"}
      </button>
      {state?.error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
