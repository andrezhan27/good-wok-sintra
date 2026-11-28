"use client";

import { pricing } from "@/lib/site-data";
import { useLanguage } from "./language";

export function PriceTable() {
  const { language, t } = useLanguage();
  const format = new Intl.NumberFormat(language, {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  });

  return (
    <div className="pricing-panel" id="precos" data-reveal>
      <table>
        <caption className="display-title">{t.pricing}</caption>
        <thead>
          <tr><th scope="col">{t.rate}</th><th scope="col">{t.price}</th></tr>
        </thead>
        <tbody>
          {pricing.map(({ label, euros }) => (
            <tr key={label.en}>
              <th scope="row">{label[language]}</th>
              <td>{format.format(euros)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="pricing-note">{t.holidayNote}</p>
    </div>
  );
}
