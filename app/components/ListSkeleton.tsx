export default function ListSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <main className="mx-auto max-w-4xl p-6" aria-busy="true">
      <div className="h-8 w-40 animate-pulse rounded bg-current opacity-10">
        <ul>
          {Array.from({ length: rows }, (_, i) => (
            <li
              key={i}
              className="h-20 animate-pulse rounded border bg-current opacity-5"
            />
          ))}
        </ul>
        <p className="sr-only" role="status">
          Loading....
        </p>
      </div>
    </main>
  );
}
