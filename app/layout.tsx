// app/layout.tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Header from "./components/Header";

export const metadata: Metadata = {
  title: "Flight Booking",
  description: "Search flights and manage your bookings",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Suspense
          fallback={
            <div className="h-14">
              <Header />
            </div>
          }
        ></Suspense>

        {children}
      </body>
    </html>
  );
}
