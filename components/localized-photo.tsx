"use client";

import Image from "next/image";
import type { Localized } from "@/lib/copy";
import { useLanguage } from "./language";

type Props = {
  src: string;
  alt: Localized;
  position: string;
  sizes: string;
};

export function LocalizedPhoto({ src, alt, position, sizes }: Props) {
  const { language } = useLanguage();

  return <Image src={src} alt={alt[language]} fill sizes={sizes} style={{ objectPosition: position }} />;
}
