import Image from "next/image";
import { CalendarDays } from "lucide-react";
import { images } from "@/lib/images";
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
          sizes="(min-width: 60rem) 450px, (min-width: 44rem) 46vw, 90vw"
        />
      </div>
      <div className="reservation-content">
        <h3 className="display-title"><Text id="reserveTitle" /></h3>
        <a className="button button-primary booking-button" href={bookingHref}>
          <CalendarDays size={17} aria-hidden="true" />
          <Text id="book" />
        </a>
      </div>
    </div>
  );
}
