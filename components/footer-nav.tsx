"use client";

import { sectionLinks } from "@/lib/copy";
import { useLanguage } from "./language";

export function FooterNav() {
  const { t } = useLanguage();

  return (
    <nav className="footer-nav" aria-label={t.footerNav}>
      {sectionLinks.map(({ href, label }) => <a key={href} href={href}>{t[label]}</a>)}
    </nav>
  );
}
