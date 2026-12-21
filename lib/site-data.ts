import type { CopyKey, Localized } from "./copy";

export const restaurant = {
  name: "Good Wok Sintra",
  address: "Rua Thilo Krassman 2, Abrunheira, 2710-089 Sintra",
  phone: "927 882 688",
  phoneHref: "tel:+351927882688",
  hours: { lunch: "12:00–15:00", dinner: "19:00–23:00" },
} as const;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(restaurant.address)}`;

export const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3110.4794786068064!2d-9.357364224022739!3d38.7756411717503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ecf004021d795%3A0x7fadd3aefb1c583!2sGood%20WOK(Sintra)!5e0!3m2!1sen!2spt!4v1795698495661!5m2!1sen!2spt";

// Re-enable online reservations when the restaurant confirms the January reopening.
export const onlineReservationsEnabled = false;
export const bookingHref = onlineReservationsEnabled ? "/reservation" : restaurant.phoneHref;
export const bookingLabel = onlineReservationsEnabled ? "book" : "bookByPhone";
export const reservationWidgetUrl = "https://reserve.intelis.pt/goodwoksintra";

export const sectionLinks = [
  { href: "#espaco", label: "space" },
  { href: "#menu", label: "menu" },
  { href: "#precos", label: "prices" },
  { href: "#informacoes", label: "info" },
] as const satisfies readonly { href: string; label: CopyKey }[];

type BuffetSchedule = { days: Localized; meal: "lunch" | "dinner" | "lunchAndDinner" };

export const pricing: readonly {
  schedules: readonly BuffetSchedule[];
  euros: number;
  childrenEuros: number;
}[] = [
  {
    schedules: [{ days: { "pt-PT": "Segunda a sexta", en: "Monday to Friday" }, meal: "lunch" }],
    euros: 14.95,
    childrenEuros: 7.95,
  },
  {
    schedules: [{ days: { "pt-PT": "Segunda a quinta", en: "Monday to Thursday" }, meal: "dinner" }],
    euros: 19.95,
    childrenEuros: 9.95,
  },
  {
    schedules: [
      { days: { "pt-PT": "Sexta-feira", en: "Friday" }, meal: "dinner" },
      { days: { "pt-PT": "Fins de semana e feriados", en: "Weekends and public holidays" }, meal: "lunchAndDinner" },
    ],
    euros: 20.95,
    childrenEuros: 9.95,
  },
];

export const takeawayEuros = 7.50;

export function httpUrl(value: unknown) {
  if (typeof value !== "string" || !/^https?:\/\//i.test(value.trim())) return undefined;

  try {
    const url = new URL(value.trim());
    if ((url.protocol === "https:" || url.protocol === "http:") && !url.username && !url.password) {
      return url.toString();
    }
  } catch {
    return undefined;
  }
}
