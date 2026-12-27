"use client";

import { useActionState, useState } from "react";
import { cancelBooking } from "@/actions/booking";

export default function CancelButton({ bookingId }: { bookingId: number }) {
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(
    cancelBooking.bind(null, bookingId),
    undefined,
  );

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="rounded border px-3 py-1 text-sm"
      >
        Cancel booking
      </button>
    );
  }

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <span className="text-sm">Cancel this booking?</span>
      <button
        type="submit"
        disabled={pending}
        className="rounded border px-3 py-1 text-sm disabled:opacity-50"
      >
        {pending ? "Cancelling..." : "Yes, cancel"}
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        disabled={pending}
        className="px-3 py-1 text-sm underline disabled:opacity-50"
      >
        Keep it
      </button>
      {state?.error && (
        <p role="alert" className="w-full text-sm text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
