"use client";

import { mapEmbedUrl } from "@/lib/site-data";
import { useLanguage } from "./language";

export function VisitMap() {
  const { t } = useLanguage();

  return (
    // Browser extensions can add a name attribute before React hydrates the iframe.
    <iframe
      className="visit-map"
      src={mapEmbedUrl}
      title={t.mapTitle}
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
      suppressHydrationWarning
    />
  );
}
