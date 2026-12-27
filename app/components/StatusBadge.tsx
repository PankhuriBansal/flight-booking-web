import type { BookingStatus } from "@/lib/types";

const styles: Record<BookingStatus, string> = {
  confirmed: "border-green-600 text-green-700",
  cancelled: "border-red-600 text-red-700",
  pending: "border-yellow-600 text-yellow-700",
};

export default function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={`rounded-full border px-2 py-0.5 text-xs capitalize ${styles[status]}`}
    >
      {status}
    </span>
  );
}
