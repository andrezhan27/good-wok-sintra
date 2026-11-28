import { CalendarDays } from "lucide-react";
import { bookingHref } from "@/lib/site-data";
import { Text } from "./language";

export function HeroBooking() {
  return (
    <a className="hero-booking button button-hero booking-button" href={bookingHref}>
      <CalendarDays size={19} aria-hidden="true" />
      <Text id="book" />
    </a>
  );
}
