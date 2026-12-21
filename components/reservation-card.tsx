import Image from "next/image";
import { images } from "@/lib/images";
import { BookingLabel } from "./booking-label";
import { bookingHref } from "@/lib/site-data";
import { Text } from "./language";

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
          <BookingLabel size={17} />
        </a>
      </div>
    </div>
  );
}
