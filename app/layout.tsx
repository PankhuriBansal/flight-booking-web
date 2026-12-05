// app/layout.tsx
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
        <Header />
        {children}
      </body>
    </html>
  );
}
