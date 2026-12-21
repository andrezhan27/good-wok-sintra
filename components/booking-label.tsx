import { CalendarDays, Phone } from "lucide-react";
import { showReservationNotice } from "@/lib/site-data";
import { Text } from "./language";

export function BookingLabel({ size }: { size: number }) {
  const Icon = showReservationNotice ? Phone : CalendarDays;
  return (
    <>
      <Icon size={size} aria-hidden="true" />
      <Text id={showReservationNotice ? "callToBook" : "book"} />
    </>
  );
}
