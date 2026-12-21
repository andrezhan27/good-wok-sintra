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
| `SUPABASE_URL` | Supabase project URL, used on the server. |
| `SUPABASE_ANON_KEY` | Server-side configuration for the Supabase anon key. The anon role needs permission to read the existing restaurant row and its two legal URL fields. |

The server reads only `terms_and_conditions_url` and `privacy_policy_url` from `restaurants` for `id = goodwoksintra`, with hourly revalidation. Each legal link appears only when its own HTTP(S) URL is available. The complaints book works independently.

During the festive period, `onlineReservationsEnabled` in `lib/site-data.ts` is set to `false` to show the reservation notice and route booking buttons to the restaurant’s phone. Set it to `true` when the restaurant resumes online reservations to restore `/reservation`, which embeds the Intelis booking widget.

## Images and content

- Published images are in `public/images`. Update the typed paths, dimensions, localized alt text or crop positions in `lib/images.ts`. The space gallery uses landscape 4:3 WebP photos, including retouched shots of the buffet aisle and hot counter.
- The hero uses one full-size WebP per crop. The browser chooses the portrait or landscape image based on viewport width.
- The buffet gallery uses restaurant photography from `public/images/menu`. The categories and bilingual image descriptions are in `lib/images.ts`.
- `good-wok-hero-wordmark.png` combines the supplied green emblem with the existing white lettering. The same emblem appears on a dark background in `app/favicon.ico` and `app/icon.png`.
- The carousel displays selected five-star Google Maps review excerpts from `lib/reviews.ts` with the reviewers’ display names. Translated excerpts are labelled, and the section links to the full Google Maps reviews.
- Edit prices and restaurant details in `lib/site-data.ts`. Site copy is in `lib/copy.ts`.
