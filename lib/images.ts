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
    { src: "/images/space-sushi-counter.webp", ...interior, position: "50% 50%", alt: { "pt-PT": "Balcão de sushi com lanternas de papel e luzes circulares", en: "Sushi counter with paper lanterns and circular ceiling lights" } },
    { src: "/images/space-buffet-aisle.webp", ...interior, position: "50% 50%", alt: { "pt-PT": "Corredor entre os balcões do buffet com pavimento geométrico", en: "Patterned tile aisle between the buffet counters" } },
    { src: "/images/space-gold-lights.webp", ...interior, position: "50% 50%", alt: { "pt-PT": "Mesas da sala com cadeiras laranja sob candeeiros dourados", en: "Dining tables with orange chairs beneath gold pendant lights" } },
    { src: "/images/space-curved-booths.webp", ...interior, position: "50% 50%", alt: { "pt-PT": "Bancos curvos e mesas redondas sob luzes circulares brancas", en: "Curved booths and round tables beneath white ring lights" } },
    { src: "/images/space-hot-buffet.webp", ...interior, position: "50% 50%", alt: { "pt-PT": "Balcão de pratos quentes com lâmpadas de cobre", en: "Hot buffet counter under copper heat lamps" } },
    { src: "/images/space-dessert-counter.webp", ...interior, position: "50% 50%", alt: { "pt-PT": "Balcão de frutas e sobremesas com taças coloridas", en: "Fruit and dessert counter with colorful bowls" } },
    { src: "/images/space-blossom-dining.webp", ...interior, position: "50% 50%", alt: { "pt-PT": "Mesas postas sob a árvore de flores cor-de-rosa", en: "Laid dining tables beneath the pink blossom tree" } },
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
