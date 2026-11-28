# Good Wok Sintra

A bilingual restaurant site built with Next.js 16, TypeScript, Tailwind CSS 4, Framer Motion and Lucide React.

## Local development

Use Node.js 22.13 or later.

```sh
npm ci
npm run dev
```

The site starts at http://localhost:3000. Run `npm run lint`, `npm run typecheck` and `npm run build` before deployment.

## Vercel

Import the GitHub repository into Vercel and select the Next.js preset. Copy `.env.example` to `.env.local` for local configuration, or set these optional variables in the Vercel project.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_RESERVATION_URL` | Valid HTTP(S) booking URL used by every reservation button. An empty or invalid value routes bookings to `tel:+351219250812`. Redeploy after changing it. |
| `SUPABASE_URL` | Supabase project URL, used on the server. |
| `SUPABASE_ANON_KEY` | Server-side configuration for the Supabase anon key. The anon role needs permission to read the existing restaurant row and its two legal URL fields. |

The server reads only `terms_and_conditions_url` and `privacy_policy_url` from `restaurants` for `id = goodwoksintra`, with hourly revalidation. Each legal link appears only when its own HTTP(S) URL is available. The complaints book works independently.

## Images and content

- Published images are in `public/images`. Update the typed paths, dimensions, localized alt text or crop positions in `lib/images.ts`. The supplied dining room photos were converted to WebP and the white logos retain their PNG transparency. Original uploads remain locally in the ignored `image-sources` directory. The gallery keeps the supplied numeric order and varies the crops where the original files share a photograph.
- When replacing the hero photos, update their smaller WebP variants in `lib/images.ts` as well. The browser chooses one portrait or landscape file for its viewport and screen density.
- `menu-1.webp` through `menu-6.webp` are six temporary images generated with built-in ImageGen. The shared prompt and six subjects are below. Replace the images with restaurant photography when available. The bilingual labels and file paths are together in `lib/images.ts`.
- `good-wok-hero-wordmark.png` is a built-in ImageGen variation of the supplied white wordmark and emblem. The prompt asks to replace the first G in “GOOD WOK” with the emblem at cap height, preserve the remaining geometric lettering and spacing, and keep the background transparent.
- The cards in `lib/reviews.ts` are labelled examples. Replace them with reviews you have permission to publish, including the rating, display name, and original URL where available. Remove the `sample` flag from verified entries.
- Edit prices and restaurant details in `lib/site-data.ts`. Site copy is in `lib/copy.ts`.

### Menu image prompts

Photorealistic editorial food photograph for Good Wok Sintra buffet website. Landscape 3:2 frame, 45-degree close shot, one matte dark ceramic plate centered, food centrally contained within the middle 55% so narrow centre crops work, charcoal brown table, no people or lettering. Warm copper side lighting from upper left, naturally deep shadows, dark restaurant atmosphere and crisp appetizing realistic detail.

1. Centered assortment of salmon nigiri, tuna nigiri and small maki rolls, neatly plated.
2. High-sided black bowl of wok-tossed noodles with bok choy, red peppers and vegetables, centered.
3. A small abundant plate of golden spring rolls, panko prawns and vegetable tempura.
4. Sliced grilled teppanyaki steak with charred peppers, mushrooms and onions.
5. Grilled whole prawns and mussels with lemon on dark ceramic.
6. Small slices of chocolate cake, fruit tartlets and berries on dark ceramic.
