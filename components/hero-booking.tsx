import { BookingLabel } from "./booking-label";
import { bookingHref } from "@/lib/site-data";

export function HeroBooking() {
  return (
    <a className="hero-booking button button-hero booking-button" href={bookingHref}>
      <BookingLabel size={19} />
    </a>
  );
}
