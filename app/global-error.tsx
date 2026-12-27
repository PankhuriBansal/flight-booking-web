"use client";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body>
        <main
          style={{ maxWidth: 640, margin: "4rem auto", padding: "0 1.5rem" }}
        >
          <h1>Something went wrong</h1>
          <p>Please try again in a moment</p>
          <button type="button" onClick={reset}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
