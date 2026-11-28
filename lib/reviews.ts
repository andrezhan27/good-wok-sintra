import type { Localized } from "./copy";

type Review = {
  quote: Localized;
  rating: 1 | 2 | 3 | 4 | 5;
  displayName: string | Localized;
  sample?: boolean;
  sourceUrl?: string;
};

export const reviews: readonly Review[] = [
  {
    quote: { "pt-PT": "Uma sala luminosa e agradável para almoçar.", en: "A bright, welcoming room for lunch." },
    rating: 5,
    displayName: { "pt-PT": "Exemplo A", en: "Example A" },
    sample: true,
  },
  {
    quote: { "pt-PT": "Gostámos de poder experimentar um pouco de tudo.", en: "We liked being able to try a bit of everything." },
    rating: 5,
    displayName: { "pt-PT": "Exemplo B", en: "Example B" },
    sample: true,
  },
  {
    quote: { "pt-PT": "Uma boa opção para jantar com amigos.", en: "A good spot for dinner with friends." },
    rating: 4,
    displayName: { "pt-PT": "Exemplo C", en: "Example C" },
    sample: true,
  },
  {
    quote: { "pt-PT": "O sushi e as sobremesas foram os nossos favoritos.", en: "The sushi and desserts were our favourites." },
    rating: 5,
    displayName: { "pt-PT": "Exemplo D", en: "Example D" },
    sample: true,
  },
];
