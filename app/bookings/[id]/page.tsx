import Link from "next/link";
import { notFound } from "next/navigation";
import { api, ApiError } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { BookingDetails } from "@/lib/types";
import CancelButton from "@/components/CancelButton";
import StatusBadge from "@/components/StatusBadge";

export default async function BookingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (!/^\d+$/.test(id)) {
    notFound();
  }

  // Asli auth check: token Express se verify hota hai
  await requireUser(`/bookings/${id}`);

  let booking: BookingDetails;
  try {
    booking = await api<BookingDetails>(`/bookings/${id}`, { auth: true });
  } catch (err) {
    // Doosre ki booking par API 404 deti hai, to wahi dikhao
    if (err instanceof ApiError && (err.status === 404 || err.status === 400)) {
      notFound();
    }
    throw err;
  }

  const cancelled = booking.status === "cancelled";

  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-2xl font-semibold">
        {cancelled ? "Booking cancelled" : "Booking confirmed ✅"}
      </h1>
      <p className="mt-1 text-sm opacity-70">Booking #{booking.booking_id}</p>

      <dl className="mt-6 space-y-3">
        <div className="flex justify-between border-b pb-2">
          <dt className="opacity-70">Route</dt>
          <dd>
            {booking.origin} → {booking.destination}
          </dd>
        </div>
        <div className="flex justify-between border-b pb-2">
          <dt className="opacity-70">Departure</dt>
          <dd>{formatDateTime(booking.departure_time)}</dd>
        </div>
        <div className="flex justify-between border-b pb-2">
          <dt className="opacity-70">Price</dt>
          <dd>{formatPrice(booking.price)}</dd>
        </div>
        <div className="flex justify-between border-b pb-2">
          <dt className="opacity-70">Status</dt>
          <dd>
            <StatusBadge status={booking.status} />
          </dd>
        </div>
        <div className="flex justify-between border-b pb-2">
          <dt className="opacity-70">Booked on</dt>
          <dd>{formatDateTime(booking.booked_at)}</dd>
        </div>
        <div className="flex justify-between border-b pb-2">
          <dt className="opacity-70">Passenger</dt>
          <dd>
            {booking.user_name} ({booking.user_email})
          </dd>
        </div>
      </dl>
      {booking.status === "confirmed" && (
        <div className="mt-6">
          <CancelButton bookingId={booking.booking_id} />
        </div>
      )}

      <div className="mt-6 flex gap-4 text-sm">
        <Link href="/bookings" className="underline">
          {" "}
          My Bookings{" "}
        </Link>
        <Link href="/bookings" className="underline">
          Book More flights
        </Link>
      </div>

      {/* <Link href="/flights" className="mt-6 inline-block underline">
        Browse more flights
      </Link> */}
    </main>
  );
}
