import Image from "next/image";
import { CalendarDays, Phone } from "lucide-react";
import { images } from "@/lib/images";
import { bookingHref, bookingLabel, onlineReservationsEnabled } from "@/lib/site-data";
import { Text } from "./language";

const BookingIcon = onlineReservationsEnabled ? CalendarDays : Phone;

export function ReservationCard() {
  return (
    <div className="reservation-card" data-reveal>
      <div className="photo-frame reservation-photo">
        <Image
          src={images.reservation.src}
          alt=""
          fill
          unoptimized
        />
      </div>
      <div className="reservation-content">
        <h3 className="display-title"><Text id="reserveTitle" /></h3>
        <a className="button button-primary booking-button" href={bookingHref}>
          <BookingIcon size={17} aria-hidden="true" />
          <Text id={bookingLabel} />
        </a>
      </div>
    </div>
  );
}
