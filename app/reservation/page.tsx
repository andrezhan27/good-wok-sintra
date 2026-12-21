import type { Metadata } from "next";
import { Text } from "@/components/language";
import { Navbar } from "@/components/navbar";
import { ReservationNotice } from "@/components/reservation-notice";
import { reservationWidgetUrl, showReservationNotice } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Reservas | Good Wok Sintra",
  description: "Reserve a sua mesa no Good Wok Sintra.",
};

export default function ReservationPage() {
  return (
    <div className="reservation-page">
      <a className="skip-link" href="#main-content"><Text id="skip" /></a>
      <Navbar variant="reservation" />
      <main className="reservation-main" id="main-content" tabIndex={-1}>
        <iframe
          src={reservationWidgetUrl}
          title="Good Wok Sintra | Reservas / Reservations"
          inert={showReservationNotice}
          tabIndex={showReservationNotice ? -1 : undefined}
        />
        <ReservationNotice />
      </main>
    </div>
  );
}
