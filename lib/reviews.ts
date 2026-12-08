import type { Language, Localized } from "./copy";

export const googleReviewsUrl = "https://www.google.com/maps/place/Good+WOK(Sintra)/@38.7756211,-9.3546491,15z/data=!4m8!3m7!1s0xd1ecf004021d795:0x7fadd3aefb1c583!8m2!3d38.7756412!4d-9.3547893!9m1!1b1!16s%2Fg%2F11_1nfz9zd";

type Review = {
  quote: Localized;
  rating: 5;
  displayName: string;
  originalLanguage: Language;
};

export const reviews: readonly Review[] = [
  {
    quote: {
      "pt-PT": "Restaurante bonito, com muitas opções e atendimento simpático",
      en: "Beautiful restaurant with lots of options and friendly service",
    },
    rating: 5,
    displayName: "Claire",
    originalLanguage: "en",
  },
  {
    quote: {
      "pt-PT": "Ótimo buffet, com uma grande variedade de opções…",
      en: "Great buffet with a wide variety of options…",
    },
    rating: 5,
    displayName: "Swostik Shrestha",
    originalLanguage: "en",
  },
  {
    quote: { "pt-PT": "… Comida asiatica e tradicional Portuguesa.", en: "… Asian and traditional Portuguese food." },
    rating: 5,
    displayName: "er jun he",
    originalLanguage: "pt-PT",
  },
  {
    quote: { "pt-PT": "Espaço agradável", en: "Nice Place" },
    rating: 5,
    displayName: "Silva Tiago",
    originalLanguage: "en",
  },
];
