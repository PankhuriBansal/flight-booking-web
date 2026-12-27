"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { api, ApiError, TOKEN_COOKIE } from "@/lib/api";
import type { Booking, FormState } from "@/lib/types";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function bookFlight(
  flightId: number,
  _prev: FormState,
  _formData: FormData,
): Promise<FormState> {
  if (!Number.isInteger(flightId) || flightId <= 0) {
    return { error: "Invalid flight" };
  }

  let booking: Booking;

  try {
    booking = await api<Booking>("/bookings", {
      method: "POST",
      body: { flight_id: flightId },
      auth: true,
    });
  } catch (err) {
    if (err instanceof ApiError) {
      if (err.status === 401) {
        // Session khatam: purani cookie hatao aur login par bhejo, phir wapas isi flight par
        (await cookies()).delete(TOKEN_COOKIE);
        redirect(`/login?next=${encodeURIComponent(`/flights/${flightId}`)}`);
      }
      if (err.status === 409) {
        return { error: "Sorry, this flight just sold out" };
      }
      if (err.status === 404) {
        return { error: "This flight no longer exists" };
      }
      return { error: err.message };
    }
    throw err;
  }
  revalidatePath("/flights");
  revalidatePath(`/flights/${flightId}`);
  revalidatePath("/bookings");
  redirect(`/bookings/${booking.id}`);
}

export async function cancelBooking(
  bookingId: number,
  _prev: FormState,
  _formData: FormData,
): Promise<FormState> {
  if (!Number.isInteger(bookingId) || bookingId <= 0) {
    return { error: "Invalid booking" };
  }
  try {
    await api<Booking>(`/bookings/${bookingId}/cancel`, {
      method: "PATCH",
      auth: true,
    });
  } catch (err) {
    if (err instanceof ApiError) {
      if (err.status === 401) {
        (await cookies()).delete(TOKEN_COOKIE);
        redirect(`/login?next=${encodeURIComponent("/bookings")}`);
      }
      if (err.status === 409) {
        // Pehle hi cancel ho chuki hai: user ka maqsad poora, list ko refresh kar do
        revalidatePath("/bookings");
        revalidatePath(`/bookings/${bookingId}`);
        return { error: "This booking was already cancelled" };
      }
      if (err.status === 404) {
        return { error: "Booking not found" };
      }
      return { error: err.message };
    }
    throw err;
  }
  revalidatePath("/bookings");
  revalidatePath(`/bookings/${bookingId}`);
  revalidatePath("/flights");
  return undefined;
}
