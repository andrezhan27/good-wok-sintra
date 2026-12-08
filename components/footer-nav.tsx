"use client";

import { sectionLinks } from "@/lib/site-data";
import { useLanguage } from "./language";

export function FooterNav() {
  const { t } = useLanguage();

  return (
    <nav className="footer-nav" aria-label={t.footerNav}>
      {sectionLinks.map(({ href, label }) => <a key={label} href={href}>{t[label]}</a>)}
    </nav>
  );
}
