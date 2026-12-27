export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-2 p-4 text-sm">
        <p>Built by Pankhuri Bansal with Next.js, express and PostgreSQL</p>
        <p className="flex gap-4">
          <a
            href="https://github.com/PankhuriBansal/flight-booking-web"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Web Repo
          </a>
          <a
            href="https://github.com/PankhuriBansal/flight-booking-app"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            API Repo
          </a>
        </p>
      </div>
    </footer>
  );
}
