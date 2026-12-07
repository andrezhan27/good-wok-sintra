"use client";

import Image from "next/image";
import { images } from "@/lib/images";
import { useLanguage } from "./language";

export function Brand({ href = "#top", onClick }: { href?: string; onClick?: () => void }) {
  const { t } = useLanguage();
  return (
    <a className="brand-link" href={href} aria-label={`Good Wok · ${t.home}`} onClick={onClick}>
      <Image {...images.wordmark} alt="" unoptimized />
    </a>
  );
}
