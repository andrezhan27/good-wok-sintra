import { Phone } from "lucide-react";
import { onlineReservationsEnabled, restaurant } from "@/lib/site-data";
import { Text } from "./language";

export function ReservationNotice() {
  if (onlineReservationsEnabled) return null;

  return (
    <aside className="reservation-notice">
      <div className="reservation-notice-inner shell">
        <p><Text id="reservationNotice" /></p>
        <a href={restaurant.phoneHref}>
          <Phone size={16} aria-hidden="true" />
          {restaurant.phone}
        </a>
      </div>
    </aside>
  );
}
