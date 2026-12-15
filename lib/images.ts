import type { Localized } from "./copy";

type ImageAsset = {
  src: `/images/${string}`;
  width: number;
  height: number;
};

type Photo = ImageAsset & { alt: Localized; position: string };
type MenuPhoto = { src: ImageAsset["src"]; alt: Localized };
type MenuCategory = { label: Localized; photos: readonly MenuPhoto[] };

function menuPhoto(file: string, pt: string, en: string): MenuPhoto {
  return { src: `/images/menu/${file}.webp`, alt: { "pt-PT": pt, en } };
}

const interior = { width: 1448, height: 1086 };
const reservation = { src: "/images/reserve-card.webp", width: 1086, height: 1448 } as const;

export const images = {
  wordmark: { src: "/images/good-wok-hero-wordmark.png", width: 1280, height: 178 },
  heroDesktop: {
    src: "/images/hero-desktop.webp",
    width: 1672,
    height: 941,
  },
  heroMobile: {
    src: "/images/hero-mobile.webp",
    width: 1086,
    height: 1448,
  },
  reservation,
  social: { src: "/images/hero-social.jpg", ...interior },
  contact: {
    ...reservation, position: "50% 49%",
    alt: { "pt-PT": "Sala de jantar com uma árvore de flores cor-de-rosa e mesas postas", en: "Dining room with a pink blossom tree and laid tables" },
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
    {
      label: { "pt-PT": "Sushi", en: "Sushi" },
      photos: [
        menuPhoto("sushi", "Sashimi de salmão e atum em travessas azuis", "Salmon and tuna sashimi on blue platters"),
        menuPhoto("sushi-2", "Tabuleiros de rolos de sushi", "Trays of sushi rolls"),
        menuPhoto("sushi-3", "Seleção de sushi com nigiri de salmão", "Assorted sushi with salmon nigiri"),
        menuPhoto("sushi-4", "Rolos de sushi alinhados em tábuas escuras", "Sushi rolls lined up on dark boards"),
      ],
    },
    {
      label: { "pt-PT": "Wok e salteados", en: "Wok & stir-fries" },
      photos: [
        menuPhoto("salteado-2", "Balcão de salteados com legumes e pratos quentes", "Stir-fry counter with vegetables and hot dishes"),
        menuPhoto("salteado-1", "Travessas de pratos quentes com ervas frescas", "Hot buffet dishes garnished with fresh herbs"),
        menuPhoto("salteado-3", "Salteados com cogumelos e legumes", "Stir-fried dishes with mushrooms and vegetables"),
        menuPhoto("salteado-4", "Travessas de pratos quentes com mexilhões junto ao balcão", "Trays of hot dishes with mussels at the buffet counter"),
      ],
    },
    {
      label: { "pt-PT": "Grelhados", en: "Grill" },
      photos: [
        menuPhoto("grelhado", "Carnes dispostas no balcão dos grelhados", "Meats laid out at the grill counter"),
        menuPhoto("grelhado-2", "Camarões e outros ingredientes para grelhar", "Prawns and other ingredients ready for the grill"),
      ],
    },
    {
      label: { "pt-PT": "Marisco", en: "Seafood" },
      photos: [
        menuPhoto("marisco", "Travessa de camarão junto ao jardim vertical", "Prawn platter beside the vertical garden"),
        menuPhoto("marisco-2", "Travessas de marisco ao longo do balcão", "Seafood platters along the buffet counter"),
      ],
    },
    {
      label: { "pt-PT": "Fritos", en: "Fried favourites" },
      photos: [
        menuPhoto("fritos", "Tabuleiros de panados e outros fritos", "Trays of breaded and fried dishes"),
        menuPhoto("fritos-2", "Batatas fritas e outros petiscos quentes", "Fries and other hot buffet snacks"),
      ],
    },
    {
      label: { "pt-PT": "Presunto e queijos", en: "Cured ham & cheese" },
      photos: [
        menuPhoto("queijo", "Seleção de queijos no buffet", "Selection of cheeses at the buffet"),
        menuPhoto("presunto", "Presunto fatiado no balcão", "Sliced cured ham at the buffet counter"),
      ],
    },
    {
      label: { "pt-PT": "Sobremesas", en: "Desserts" },
      photos: [
        menuPhoto("sobremesa-2", "Bolos e pastelaria no balcão de sobremesas", "Cakes and pastries at the dessert counter"),
        menuPhoto("sobremesa", "Tabuleiros de sobremesas coloridas", "Trays of colourful desserts"),
        menuPhoto("sobremesa-4", "Copos individuais de sobremesas e mousses", "Individual dessert and mousse cups"),
        menuPhoto("sobremesa-5", "Taças de gomas e outros doces", "Bowls of gummy sweets and other sweets"),
      ],
    },
  ] satisfies MenuCategory[],
} as const satisfies {
  wordmark: ImageAsset;
  heroDesktop: ImageAsset;
  heroMobile: ImageAsset;
  reservation: ImageAsset;
  social: ImageAsset;
  contact: Photo;
  space: readonly Photo[];
  menu: readonly MenuCategory[];
};
