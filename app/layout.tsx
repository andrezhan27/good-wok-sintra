import type { Metadata } from "next";
import localFont from "next/font/local";
import { LanguageProvider } from "@/components/language";
import { images } from "@/lib/images";
import "./globals.css";

const bodyFont = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  variable: "--body-font",
  display: "swap",
  weight: "100 1000",
});

const title = "Good Wok Sintra | Buffet asiático na Abrunheira";
const description = "Explore o buffet do Good Wok Sintra, consulte preços e horários e reserve a sua mesa na Abrunheira.";
const hostname = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const socialImage = { url: images.social.src, width: images.social.width, height: images.social.height, alt: "Interior do Good Wok Sintra" };

export const metadata: Metadata = {
  metadataBase: new URL(hostname ? `https://${hostname}` : "http://localhost:3000"),
  title,
  description,
  openGraph: {
    title,
    description,
    siteName: "Good Wok Sintra",
    locale: "pt_PT",
    type: "website",
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-PT" className={bodyFont.variable}>
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
