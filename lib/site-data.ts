import type { Localized } from "./copy";

export const restaurant = {
  name: "Good Wok Sintra",
  address: "Rua Thilo Krassman 2, Abrunheira, 2710-089 Sintra",
  phone: "219 250 812",
  phoneHref: "tel:+351219250812",
  hours: { lunch: "12:00–15:00", dinner: "19:00–23:00" },
} as const;

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(restaurant.address)}`;

export const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3110.4794786068064!2d-9.357364224022739!3d38.7756411717503!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ecf004021d795%3A0x7fadd3aefb1c583!2sGood%20WOK(Sintra)!5e0!3m2!1sen!2spt!4v1795698495661!5m2!1sen!2spt";

export const pricing: readonly { label: Localized; euros: number }[] = [
  { label: { "pt-PT": "Almoço, segunda a sexta", en: "Lunch, Monday to Friday" }, euros: 18 },
  { label: { "pt-PT": "Jantar, segunda a quinta", en: "Dinner, Monday to Thursday" }, euros: 19 },
  {
    label: { "pt-PT": "Jantar de sexta, fins de semana e feriados", en: "Friday dinner, weekends and public holidays" },
    euros: 20,
  },
  { label: { "pt-PT": "Crianças", en: "Children" }, euros: 10 },
];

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

export const bookingHref = httpUrl(process.env.NEXT_PUBLIC_RESERVATION_URL) ?? restaurant.phoneHref;
