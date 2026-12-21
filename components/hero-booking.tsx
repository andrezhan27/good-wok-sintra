import { CalendarDays, Phone } from "lucide-react";
import { bookingHref, bookingLabel, onlineReservationsEnabled } from "@/lib/site-data";
import { Text } from "./language";

const BookingIcon = onlineReservationsEnabled ? CalendarDays : Phone;

export function HeroBooking() {
  return (
    <a className="hero-booking button button-hero booking-button" href={bookingHref}>
      <BookingIcon size={19} aria-hidden="true" />
      <Text id={bookingLabel} />
    </a>
  );
}
