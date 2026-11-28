import type { Localized } from "./copy";

type ImageAsset = {
  src: `/images/${string}`;
  width: number;
  height: number;
};

type HeroAsset = ImageAsset & { variants: readonly ImageAsset[] };
type Photo = ImageAsset & { alt: Localized; position: string };
type MenuImage = { src: ImageAsset["src"]; label: Localized; position: string };

const interior = { width: 1448, height: 1086 };

export const images = {
  wordmark: { src: "/images/good-wok-hero-wordmark.png", width: 1280, height: 178 },
  heroDesktop: {
    src: "/images/hero-desktop.webp",
    ...interior,
    variants: [{ src: "/images/hero-desktop-1040.webp", width: 1040, height: 780 }],
  },
  heroMobile: {
    src: "/images/hero-mobile.webp",
    width: 941,
    height: 1672,
    variants: [
      { src: "/images/hero-mobile-480.webp", width: 480, height: 853 },
      { src: "/images/hero-mobile-800.webp", width: 800, height: 1421 },
    ],
  },
  reservation: { src: "/images/reserve-card.webp", ...interior },
  social: { src: "/images/hero-social.jpg", ...interior },
  contact: {
    src: "/images/contact-section.webp", ...interior, position: "45% 53%",
    alt: { "pt-PT": "Árvore de flores cor-de-rosa junto às janelas da sala", en: "Pink blossom tree beside the dining room windows" },
  } satisfies Photo,
  space: [
    { src: "/images/space-1.webp", ...interior, position: "35% 50%", alt: { "pt-PT": "Passagem junto ao buffet e à divisória de vidro turquesa", en: "Walkway by the buffet and turquoise glass divider" } },
    { src: "/images/space-2.webp", ...interior, position: "56% 55%", alt: { "pt-PT": "Zona de estar junto às janelas panorâmicas", en: "Lounge beside the panoramic windows" } },
    { src: "/images/space-3.webp", ...interior, position: "32% 64%", alt: { "pt-PT": "Árvore florida entre as mesas da sala", en: "Blossom tree between the dining room tables" } },
    { src: "/images/space-4.webp", ...interior, position: "50% 41%", alt: { "pt-PT": "Ilha do buffet sob o teto ondulado", en: "Buffet island beneath the curved ceiling" } },
    { src: "/images/space-5.webp", ...interior, position: "53% 44%", alt: { "pt-PT": "Balcão de fritos sob os anéis de luz", en: "Fried food counter under rings of light" } },
    { src: "/images/space-6.webp", ...interior, position: "76% 54%", alt: { "pt-PT": "Bancos junto às janelas e ramos floridos", en: "Seating by the windows and flowering branches" } },
    { src: "/images/space-7.webp", ...interior, position: "73% 22%", alt: { "pt-PT": "Pormenor do teto e da iluminação sobre o buffet", en: "Ceiling and lighting detail above the buffet" } },
    { src: "/images/space-8.webp", ...interior, position: "79% 65%", alt: { "pt-PT": "Balcão do buffet com acabamentos em madeira e azulejo", en: "Buffet counter with wood and tile finishes" } },
  ] satisfies Photo[],
  menu: [
    { src: "/images/menu-1.webp", label: { "pt-PT": "Sushi", en: "Sushi" }, position: "50% 52%" },
    { src: "/images/menu-2.webp", label: { "pt-PT": "Wok", en: "Wok" }, position: "50% 50%" },
    { src: "/images/menu-3.webp", label: { "pt-PT": "Fritos", en: "Fried" }, position: "50% 52%" },
    { src: "/images/menu-4.webp", label: { "pt-PT": "Teppanyaki", en: "Teppanyaki" }, position: "50% 50%" },
    { src: "/images/menu-5.webp", label: { "pt-PT": "Marisco", en: "Seafood" }, position: "51% 52%" },
    { src: "/images/menu-6.webp", label: { "pt-PT": "Sobremesas", en: "Desserts" }, position: "49% 52%" },
  ] satisfies MenuImage[],
} as const satisfies {
  wordmark: ImageAsset;
  heroDesktop: HeroAsset;
  heroMobile: HeroAsset;
  reservation: ImageAsset;
  social: ImageAsset;
  contact: Photo;
  space: readonly Photo[];
  menu: readonly MenuImage[];
};
