import Link from "next/link";
import { api } from "../lib/api";
import { formatDateTime, formatPrice } from "../lib/format";
import type { Flight, Paginated } from "../lib/types";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const one = (value: string | string[] | undefined): string | undefined =>
  Array.isArray(value) ? value[0] : value;

export const metadata = { title: "Flights" };

export default async function FlightsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const origin = one(sp.origin)?.trim().toUpperCase() || undefined;
  const destination = one(sp.destination)?.trim().toUpperCase() || undefined;
  const page = Math.max(1, Math.floor(Number(one(sp.page))) || 1);

  const query = new URLSearchParams({ page: String(page) });
  if (origin) query.set("origin", origin);
  if (destination) query.set("destination", destination);

  const { data: flights, meta } = await api<Paginated<Flight>>(
    `/flights?${query.toString()}`,
  );

  const pageHref = (target: number): string => {
    const params = new URLSearchParams();
    if (origin) params.set("origin", origin);
    if (destination) params.set("destination", destination);
    params.set("page", String(target));
    return `/flights?${params.toString()}`;
  };

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="text-2xl font-semibold">Flights</h1>

      <form
        action="/flights"
        method="get"
        className="mt-4 flex flex-wrap items-end gap-3"
      >
        <div>
          <label htmlFor="origin" className="block text-sm">
            From
          </label>
          <input
            id="origin"
            name="origin"
            defaultValue={origin}
            maxLength={3}
            placeholder="DEL"
            className="mt-1 w-24 rounded border bg-transparent px-3 py-2 uppercase"
          />
        </div>
        <div>
          <label htmlFor="destination" className="block text-sm">
            To
          </label>
          <input
            id="destination"
            name="destination"
            defaultValue={destination}
            maxLength={3}
            placeholder="BOM"
            className="mt-1 w-24 rounded border bg-transparent px-3 py-2 uppercase"
          />
        </div>
        <button type="submit" className="rounded border px-4 py-2">
          Search
        </button>
        {(origin || destination) && (
          <Link href="/flights" className="py-2 text-sm underline">
            Clear
          </Link>
        )}
      </form>

      {flights.length === 0 ? (
        <p className="mt-8 text-sm">No flights found.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {flights.map((flight) => (
            <li
              key={flight.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded border p-4"
            >
              <div>
                {/* <p className="text-lg font-medium">
                  {flight.origin} → {flight.destination}
                </p> */}
                <Link
                  href={`/flights/${flight.id}`}
                  className="text-lg font-medium underline"
                >
                  {flight.origin} -- {flight.destination}
                </Link>
                <p className="text-sm opacity-70">
                  {formatDateTime(flight.departure_time)}
                </p>
              </div>
              <div className="text-right">
                <p className="font-medium">{formatPrice(flight.price)}</p>
                <p className="text-sm opacity-70">
                  {flight.seats_available === 0
                    ? "Sold out"
                    : `${flight.seats_available} seats left`}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      {meta.totalPages > 1 && (
        <nav aira-label="Pagination" className="mt-6 flex items-center justify-between text-sm">
          {meta.page > 1 ? (
            <Link href={pageHref(meta.page - 1)} className="underline">
              ← Previous
            </Link>
          ) : (
            <span />
          )}
          <span>
            Page {meta.page} of {meta.totalPages}
          </span>
          {meta.page < meta.totalPages ? (
            <Link href={pageHref(meta.page + 1)} className="underline">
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
