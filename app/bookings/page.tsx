import { Suspense } from "react";
import Link from "next/link";
import CancelButton from "@/components/CancelButton";
import StatusBadge from "@/components/StatusBadge";
import { api } from "@/lib/api";
import { requireUser } from "@/lib/auth";
import { formatDateTime, formatPrice } from "@/lib/format";
import type { BookingDetails, Paginated } from "@/lib/types";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
type Tab = "all" | "confirmed" | "cancelled";

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "confirmed", label: "Confirmed" },
  { key: "cancelled", label: "Cancelled" },
];

const one = (value: string | string[] | undefined): string | undefined =>
  Array.isArray(value) ? value[0] : value;

export const metadata = { title: "My Bookings" };

// Outer page: sync, koi dynamic data yahan access nahi hota
export default function MyBookingsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense fallback={<BookingsSkeleton />}>
      <BookingsContent searchParams={searchParams} />
    </Suspense>
  );
}

// Inner component: saara dynamic kaam (cookies, searchParams, fetch) yahan
async function BookingsContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  await requireUser("/bookings");

  const sp = await searchParams;
  const rawTab = one(sp.status);
  const tab: Tab =
    rawTab === "confirmed" || rawTab === "cancelled" ? rawTab : "all";
  const page = Math.max(1, Math.floor(Number(one(sp.page))) || 1);

  const query = new URLSearchParams({ page: String(page) });
  if (tab !== "all") query.set("status", tab);

  const { data: bookings, meta } = await api<Paginated<BookingDetails>>(
    `/bookings?${query.toString()}`,
    { auth: true },
  );

  const href = (targetTab: Tab, targetPage = 1): string => {
    const params = new URLSearchParams();
    if (targetTab !== "all") params.set("status", targetTab);
    if (targetPage > 1) params.set("page", String(targetPage));
    const qs = params.toString();
    return qs ? `/bookings?${qs}` : "/bookings";
  };

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-semibold">My bookings</h1>

      <nav aria-label="Filter bookings by sta">
        {TABS.map((t) => (
          <Link
            key={t.key}
            href={href(t.key)}
            aria-current={tab === t.key ? "page" : undefined}
            className={`rounded border px-3 py-1 text-sm ${tab === t.key ? "font-semibold underline" : "opacity-70"}`}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      {bookings.length === 0 ? (
        <div className="mt-8 text-sm">
          {page > 1 ? (
            <p>
              No bookings on this page.{" "}
              <Link href={href(tab)} className="underline">
                Go to the first page
              </Link>
            </p>
          ) : (
            <p>
              No bookings here yet.{" "}
              <Link href="/flights" className="underline">
                Find a flight
              </Link>
            </p>
          )}
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {bookings.map((b) => (
            <li key={b.booking_id} className="rounded border p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Link
                    href={`/bookings/${b.booking_id}`}
                    className="text-lg font-medium underline"
                  >
                    {b.origin} → {b.destination}
                  </Link>
                  <p className="text-sm opacity-70">
                    {formatDateTime(b.departure_time)}
                  </p>
                  <p className="text-xs opacity-60">
                    Booking #{b.booking_id}, booked{" "}
                    {formatDateTime(b.booked_at)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatPrice(b.price)}</p>
                  <div className="mt-1">
                    <StatusBadge status={b.status} />
                  </div>
                </div>
              </div>

              {b.status === "confirmed" && (
                <div className="mt-3">
                  <CancelButton bookingId={b.booking_id} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {meta.totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-6 flex items-center justify-between text-sm"
        >
          {meta.page > 1 ? (
            <Link href={href(tab, meta.page - 1)} className="underline">
              ← Previous
            </Link>
          ) : (
            <span />
          )}
          <span>
            Page {meta.page} of {meta.totalPages}
          </span>
          {meta.page < meta.totalPages ? (
            <Link href={href(tab, meta.page + 1)} className="underline">
              Next →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </main>
  );
}

// Loading placeholder
function BookingsSkeleton() {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
      <div className="mt-4 flex gap-2">
        <div className="h-8 w-16 animate-pulse rounded bg-gray-200" />
        <div className="h-8 w-24 animate-pulse rounded bg-gray-200" />
        <div className="h-8 w-24 animate-pulse rounded bg-gray-200" />
      </div>
      <div className="mt-6 space-y-3">
        <div className="h-24 animate-pulse rounded bg-gray-200" />
        <div className="h-24 animate-pulse rounded bg-gray-200" />
        <div className="h-24 animate-pulse rounded bg-gray-200" />
      </div>
    </main>
  );
}
